import { Schema } from 'mongoose';
import AgencyPartnerAccountProfiles from './../schemas/AgencyPartnerAccountProfileSchema';

class AgencyPartnerAccountProfile {
    getModelById(id: Schema.Types.ObjectId) {
        return AgencyPartnerAccountProfiles.findById(id);
    }

    getModel(query: any) {
        if (Array.isArray(query)) {
            return AgencyPartnerAccountProfiles.aggregate(query);
        } else {
            return AgencyPartnerAccountProfiles.findOne(query);
        }
    }

    getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return AgencyPartnerAccountProfiles.aggregate(query);
        } else {
            return AgencyPartnerAccountProfiles.find(query);
        }
    }

    createModel(data: any) {
        const agencySchema = new AgencyPartnerAccountProfiles(data);
        return agencySchema.save();
    }

    updateModel(id: Schema.Types.ObjectId, data: any) {
        return AgencyPartnerAccountProfiles.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteModel(id: Schema.Types.ObjectId) {
        return AgencyPartnerAccountProfiles.findByIdAndRemove(id);
    }
}

export const agencyPartnerAccountProfile = new AgencyPartnerAccountProfile();
