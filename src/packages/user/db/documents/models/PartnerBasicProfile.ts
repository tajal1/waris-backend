import { Schema } from 'mongoose';
import PartnerBasicProfiles from '../schemas/PartnerBasicProfileSchema';

class PartnerBasicProfile {
    getModelById(id: Schema.Types.ObjectId) {
        return PartnerBasicProfiles.findById(id);
    }

    getModel(query: any) {
        if (Array.isArray(query)) {
            return PartnerBasicProfiles.aggregate(query);
        } else {
            return PartnerBasicProfiles.findOne(query);
        }
    }

    getModelCollation(query: any) {
        if (Array.isArray(query)) {
            return PartnerBasicProfiles.aggregate(query);
        } else {
            return PartnerBasicProfiles.find(query);
        }
    }

    createModel(data: any) {
        const agencySchema = new PartnerBasicProfiles(data);
        return agencySchema.save();
    }

    updateModel(id: Schema.Types.ObjectId, data: any) {
        return PartnerBasicProfiles.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteModel(id: Schema.Types.ObjectId) {
        return PartnerBasicProfiles.findByIdAndRemove(id);
    }
}

export const partnerBasicProfile = new PartnerBasicProfile();
