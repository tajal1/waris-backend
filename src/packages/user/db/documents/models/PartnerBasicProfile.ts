import { Schema } from 'mongoose';
import PartnerBasicProfiles from '../schemas/PartnerBasicProfileSchema';

export class PartnerBasicProfile {
    public static getModelById(id: Schema.Types.ObjectId, include?: any) {
        return PartnerBasicProfiles.findById(id);
    }

    public static getModel(query: any) {
        if (Array.isArray(query)) {
            return PartnerBasicProfiles.aggregate(query);
        } else {
            return PartnerBasicProfiles.findOne(query);
        }
    }

    public static getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return PartnerBasicProfiles.aggregate(query);
        } else {
            return PartnerBasicProfiles.find(query);
        }
    }

    public static createModel(data: any, transaction?: any) {
        const agencySchema = new PartnerBasicProfiles(data);
        return agencySchema.save();
    }

    public static updateModel(id: Schema.Types.ObjectId, data: any, transaction?: any) {
        return PartnerBasicProfiles.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    public static deleteModel(id: Schema.Types.ObjectId, transaction?: any) {
        return PartnerBasicProfiles.findByIdAndRemove(id);
    }
}
