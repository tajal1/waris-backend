import { Schema } from 'mongoose';
import AgencyCompanySettings from '../schemas/AgencyCompanySettingSchema';

class AgencyCompanySetting {
    getModelById(id: Schema.Types.ObjectId) {
        return AgencyCompanySettings.findById(id);
    }

    getModel(query: any) {
        if (Array.isArray(query)) {
            return AgencyCompanySettings.aggregate(query);
        } else {
            return AgencyCompanySettings.findOne(query);
        }
    }

    getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return AgencyCompanySettings.aggregate(query);
        } else {
            return AgencyCompanySettings.find(query);
        }
    }

    createModel(data: any) {
        const agencyCompanySetting = new AgencyCompanySettings(data);
        return agencyCompanySetting.save();
    }

    updateModel(id: Schema.Types.ObjectId, data: any) {
        return AgencyCompanySettings.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteModel(id: Schema.Types.ObjectId) {
        return AgencyCompanySettings.findByIdAndRemove(id);
    }
}

export const agencyCompanySetting = new AgencyCompanySetting();
