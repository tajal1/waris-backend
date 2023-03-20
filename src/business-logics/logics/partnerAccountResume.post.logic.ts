import { IRC } from 'lib-irc'
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { RESUME_FILE_TYPE } from '../../config/constant'
import { throwError } from '../../private-modules/error/customErrorThrow.service'
import { ERROR_CONSTANTS } from '../../private-modules/error/error.constants'
import { cloudStorage } from '../../private-modules/upload/cloudStorage'
import { checkFileExtension } from '../functionals/checkFileExtension'
import { getAbsolutePath } from '../functionals/getAbsolutePath'
import { TPartnerAccountResume } from '../stubs/partneraccountresume.type'
import { PROJ_CONFIG } from '../../config/project.config'
import { sendAnnotatedEmail } from '../functionals/sendAnnotatedEmail'
import { unlinkFileAsync } from '../../private-modules/upload/unlinkFileAsync'

/**
 * Get & set the absolute file path from folder
 * Check file extensions if .doc or .pdf
 * Upload file to AWS S3 Bucket
 * Get the agencyId and counselorAccountId
 * Create partnerAccountResume
 * SendMail to the system entry mail
 * SendMessage to the counselor(if any)
 * If upload process success and notification(message,mail) failed client still will receive success message with notificationSend failed.
 * If any of the above process failed or all the process successfully completed unlink file from the folder
 */

const resumeFileExt = [RESUME_FILE_TYPE.PDF, RESUME_FILE_TYPE.DOCS]

const uploadResume: Logic<any> = async (req: any, Model: any) => {
    const data = req?.body
    const file = req.files[0]
    file.path = getAbsolutePath(file.path)

    if (!checkFileExtension(file, resumeFileExt)) {
        await unlinkFileAsync(file.path)
        throwError(ERROR_CONSTANTS.FILE_ERROR.MESSAGE, ERROR_CONSTANTS.FILE_ERROR.CODE)
    }

    try {
        // STEP:01 Upload file to AWS S3 bucket
        let URL = await cloudStorage.uploadFile(file)

        // STEP:02 get agencyId, counselorAgentAccountAgencyId to - sendMessage and save as recepient tags
        const partnerAccountAgencies = IRC.instance.getResource('PartnerAccountAgencies')
        const partnerAccountAgency = await partnerAccountAgencies?.get(
            {
                query: { query: JSON.stringify({ partnerAccountId: data?.partnerAccountId }) }
            },
            true
        )
        const partnerAccountAgencyId = partnerAccountAgency?.rows[0]?.agencyId
        const counselorAgentAccountAgencyId = partnerAccountAgency?.rows[0]?.counselorAgentAccountAgencyId

        const resumeData = {
            partnerAccountId: data.partnerAccountId,
            fileName: file.filename,
            tags: [PROJ_CONFIG.DEFAULT_EMAIL_RECEIPIENT, counselorAgentAccountAgencyId],
            type: data.type,
            uploadDate: new Date().toISOString(),
            fileURL: URL
        }

        // STEP:03 Save uploaded resume info
        const partnerAccountResume: TPartnerAccountResume = await Model.createModel({ ...resumeData })

        // STEP:04 SendMessage and mail to interested parties [mailTo - waris_entry_mail, messageTo - counselor (if any)]
        const isNotificationSent = await sendNotifications({ partnerAccountAgencyId, counselorAgentAccountAgencyId })

        await unlinkFileAsync(file.path)
        return {
            fileURL: partnerAccountResume.fileURL,
            fileUpload: true,
            notificationSend: isNotificationSent
        }
    } catch (error) {
        await unlinkFileAsync(file.path)
        return Promise.reject(error)
    }
}

async function sendNotifications({
    partnerAccountAgencyId,
    counselorAgentAccountAgencyId
}: {
    partnerAccountAgencyId: number
    counselorAgentAccountAgencyId: number | null
}) {
    try {
        const annotationData = {}
        await sendAnnotatedEmail(
            PROJ_CONFIG.TAG_RESUME_UPLOAD_TEMPLATE,
            partnerAccountAgencyId,
            true,
            annotationData,
            PROJ_CONFIG.DEFAULT_ENTRY_MAIL
        )
        if (counselorAgentAccountAgencyId) {
            // sendMessage()
        }
        return true
    } catch (error) {
        return false
    }
}

Registerer.instance.register('PartnerAccountResume', Method.post, uploadResume)
