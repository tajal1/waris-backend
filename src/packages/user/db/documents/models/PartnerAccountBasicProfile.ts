import mongoose, { Schema } from 'mongoose';
import PartnerAccountBasicProfiles from './../schemas/PartnerAccountBasicProfileSchema';

class PartnerAccountBasicProfile {
    getPartnerAccountBasicProfileById(id: Schema.Types.ObjectId) {
        return PartnerAccountBasicProfiles.findById(id);
    }

    getPartnerAccountBasicProfile(query: any) {
        return PartnerAccountBasicProfiles.findOne(query);
    }

    getPartnerAccountBasicProfiles(query: any) {
        if (Array.isArray(query)) {
            return PartnerAccountBasicProfiles.aggregate(query);
        } else {
            return PartnerAccountBasicProfiles.find(query);
        }
    }

    createPartnerAccountBasicProfile(data: any) {
        const agencySchema = new PartnerAccountBasicProfiles(data);
        return agencySchema.save();
    }

    updatePartnerAccountBasicProfile(id: Schema.Types.ObjectId, data: any) {
        return PartnerAccountBasicProfiles.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deletePartnerAccountBasicProfile(id: Schema.Types.ObjectId) {
        return PartnerAccountBasicProfiles.findByIdAndRemove(id);
    }
}

export const partnerAccountBasicProfile = new PartnerAccountBasicProfile();
