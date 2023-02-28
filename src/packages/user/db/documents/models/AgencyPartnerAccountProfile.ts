import { Schema } from 'mongoose';
import AgencyPartnerAccountProfiles from '../schemas/AgencyPartnerAccountProfileSchema';

export class AgencyPartnerAccountProfile {
    public static getModelById(id: Schema.Types.ObjectId, include?: any) {
        return AgencyPartnerAccountProfiles.findById(id);
    }

    public static getModel(query: any) {
        if (Array.isArray(query)) {
            return AgencyPartnerAccountProfiles.aggregate(query);
        } else {
            return AgencyPartnerAccountProfiles.findOne(query);
        }
    }

    public static getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return AgencyPartnerAccountProfiles.aggregate(query);
        } else {
            return AgencyPartnerAccountProfiles.find(query);
        }
    }

    public static createModel(data: any, transaction?: any) {
        const agencySchema = new AgencyPartnerAccountProfiles(data);
        return agencySchema.save();
    }

    public static updateModel(id: Schema.Types.ObjectId, data: any, transaction?: any) {
        return AgencyPartnerAccountProfiles.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    public static deleteModel(id: Schema.Types.ObjectId, transaction?: any) {
        return AgencyPartnerAccountProfiles.findByIdAndRemove(id);
    }
}
