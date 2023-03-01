import { IRC, IResComm } from 'lib-irc';
import { Logic, Method, Registerer } from 'lib-logic-injection-interface';
import { Transaction } from 'sequelize';
import { API_METHODS, JOB_APPROACH_TYPE, USER_GROUP } from '../../config/constant';
import { checkDateIsExpired } from '../functionals/checkDateIsExpired';
import { getUserIdFromTokenPayload } from '../functionals/getUserIdFromTokenPayload';
import { TPartnerInvoice } from '../stubs/partnerinvoice.type';

const updatePartnerInvoice: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req?.body, ...req?.params };

    try {
        const partnerInvoice: TPartnerInvoice = await Model.getModelById(data.id);

        if (partnerInvoice.reviewStatus == 'ok') {
            return Promise.reject({ message: 'this invoice is already approved' });
        }
        if (data?.reviewStatus != null) {
            data.isDraft = false;
        }
        let updatedPartnerInvoice;
        if (partnerInvoice.isDraft == true || partnerInvoice.reviewStatus == 'ng') {
            let updatePartnerInvoiceBody = data;
            updatedPartnerInvoice = Model.updateModel(partnerInvoice, updatePartnerInvoiceBody, null);
        }
        return updatedPartnerInvoice;
    } catch (error) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('PartnerInvoice', Method.patch, updatePartnerInvoice);
