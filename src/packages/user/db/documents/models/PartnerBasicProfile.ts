import { Schema } from 'mongoose';
import PartnerBasicProfiles from '../schemas/PartnerBasicProfileSchema';

class PartnerBasicProfile {
    getPartnerBasicProfileById(id: Schema.Types.ObjectId) {
        return PartnerBasicProfiles.findById(id);
    }

    getPartnerBasicProfile(query: any) {
        if (Array.isArray(query)) {
            return PartnerBasicProfiles.aggregate(query);
        } else {
            return PartnerBasicProfiles.findOne(query);
        }
    }

    getPartnerBasicProfiles(query: any) {
        if (Array.isArray(query)) {
            return PartnerBasicProfiles.aggregate(query);
        } else {
            return PartnerBasicProfiles.find(query);
        }
    }

    createPartnerBasicProfile(data: any) {
        const agencySchema = new PartnerBasicProfiles(data);
        return agencySchema.save();
    }

    updatePartnerBasicProfile(id: Schema.Types.ObjectId, data: any) {
        return PartnerBasicProfiles.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deletePartnerBasicProfile(id: Schema.Types.ObjectId) {
        return PartnerBasicProfiles.findByIdAndRemove(id);
    }
}

export const partnerBasicProfile = new PartnerBasicProfile();
