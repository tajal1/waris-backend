import * as libCloudStore from 'lib-cloud-store'
import { PROJ_CONFIG } from '../../config/project.config'

const ruleSet: libCloudStore.AWSRuleSet = new libCloudStore.AWSRuleSet(
    PROJ_CONFIG.LCS_DEFAULT_RULE_NAME,
    process.env.AWS_BUCKET ?? '',
    process.env.LCS_BUCKET_FOLDER_NAME ?? '',
    PROJ_CONFIG.FILE_EXTENSIONS,
    PROJ_CONFIG.MAX_FILE_UPLOAD_SIZE
)

const sdkInstance: libCloudStore.AWSServiceWrapper = new libCloudStore.AWSServiceWrapper({
    region: process.env.AWS_DEFAULT_REGION ?? '',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? ''
})

const cloudStorage: libCloudStore.AWSCloudStorage = new libCloudStore.AWSStorageService().cloudStorageWith(
    sdkInstance,
    ruleSet
)

export { cloudStorage }
