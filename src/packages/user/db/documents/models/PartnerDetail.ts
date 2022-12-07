import mongoose, { Schema } from 'mongoose';
import PartnerDetails from './../schemas/PartnerDetailSchema';

class PartnerDetail {
    getPartnerDetailById(id: Schema.Types.ObjectId) {
        return PartnerDetails.findById(id);
    }

    getPartnerDetail(query: any) {
        return PartnerDetails.findOne(query);
    }

    getPartnerDetails(query: any) {
        return PartnerDetails.find(query);
    }

    createPartnerDetail(data: any) {
        const agencySchema = new PartnerDetails(data);
        return agencySchema.save();
    }

    updatePartnerDetail(id: Schema.Types.ObjectId, data: any) {
        return PartnerDetails.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deletePartnerDetail(id: Schema.Types.ObjectId) {
        return PartnerDetails.findByIdAndRemove(id);
    }
}

export const partnerDetail = new PartnerDetail();
