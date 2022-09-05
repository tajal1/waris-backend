import { validatorConstant, RISK_STATUS } from '../../types/validatorConstant';
import dayjs from 'dayjs';
import * as Yup from 'yup';

export const patchThreadMessageAttachmentValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                threadMessageId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                attachmentURL: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                isDeleted: Yup.boolean()
                    .typeError((object: any) => {
                        return { ...validatorConstant.BOOLEAN, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
            })
        }
    },
    method: 'PATCH'
};
