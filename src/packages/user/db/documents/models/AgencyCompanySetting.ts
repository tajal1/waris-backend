import { Schema } from 'mongoose';
import AgencyCompanySettings from '../schemas/AgencyCompanySettingSchema';

export class AgencyCompanySetting {
    public static getModelById(id: Schema.Types.ObjectId, include?: any) {
        return AgencyCompanySettings.findById(id);
    }

    public static getModel(query: any) {
        if (Array.isArray(query)) {
            return AgencyCompanySettings.aggregate(query);
        } else {
            return AgencyCompanySettings.findOne(query);
        }
    }

    public static getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return AgencyCompanySettings.aggregate(query);
        } else {
            return AgencyCompanySettings.find(query);
        }
    }

    public static createModel(data: any, transaction?: any) {
        const agencySchema = new AgencyCompanySettings(data);
        return agencySchema.save();
    }

    public static updateModel(id: Schema.Types.ObjectId, data: any, transaction?: any) {
        return AgencyCompanySettings.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    public static deleteModel(id: Schema.Types.ObjectId, transaction?: any) {
        return AgencyCompanySettings.findByIdAndRemove(id);
    }
}
