import { TPartnerInvoice } from './../stubs/partnerinvoice.type';
import { Logic, Method, Registerer } from 'lib-logic-injection-interface';

const deletePartnerInvoice: Logic<any> = async (req: any, Model: any) => {
    const partnerInvoiceId = req?.params?.id;

    try {
        // STEP 01
        const partnerInvoice: TPartnerInvoice = await Model.getModelById(partnerInvoiceId);

        // STEP 02
        if (partnerInvoice?.reviewStatus === null) {
            return await Model.deleteModel({ id: partnerInvoiceId });
        } else {
            throw new Error('This partner invoice is not deletable');
        }
    } catch (error) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('PartnerInvoice', Method.del, deletePartnerInvoice);
