import { Schema } from 'mongoose';
import AgencyPartnerAccountProfiles from './../schemas/AgencyPartnerAccountProfileSchema';

class AgencyPartnerAccountProfile {
    getAgencyPartnerAccountProfileById(id: Schema.Types.ObjectId) {
        return AgencyPartnerAccountProfiles.findById(id);
    }

    getAgencyPartnerAccountProfile(query: any) {
        if (Array.isArray(query)) {
            return AgencyPartnerAccountProfiles.aggregate(query);
        } else {
            return AgencyPartnerAccountProfiles.findOne(query);
        }
    }

    getAgencyPartnerAccountProfiles(query: any) {
        if (Array.isArray(query)) {
            return AgencyPartnerAccountProfiles.aggregate(query);
        } else {
            return AgencyPartnerAccountProfiles.find(query);
        }
    }

    createAgencyPartnerAccountProfile(data: any) {
        const agencySchema = new AgencyPartnerAccountProfiles(data);
        return agencySchema.save();
    }

    updateAgencyPartnerAccountProfile(id: Schema.Types.ObjectId, data: any) {
        return AgencyPartnerAccountProfiles.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteAgencyPartnerAccountProfile(id: Schema.Types.ObjectId) {
        return AgencyPartnerAccountProfiles.findByIdAndRemove(id);
    }
}

export const agencyPartnerAccountProfile = new AgencyPartnerAccountProfile();
