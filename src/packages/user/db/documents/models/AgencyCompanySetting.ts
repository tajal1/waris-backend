import { Schema } from 'mongoose';
import AgencyCompanySettings from '../schemas/AgencyCompanySettingSchema';

class AgencyCompanySetting {
    getAgencyCompanySettingById(id: Schema.Types.ObjectId) {
        return AgencyCompanySettings.findById(id);
    }

    getAgencyCompanySetting(query: any) {
        return AgencyCompanySettings.findOne(query);
    }

    getAgencyCompanySettings(query: any) {
        return AgencyCompanySettings.find(query);
    }

    createAgencyCompanySetting(data: any) {
        const agencyCompanySetting = new AgencyCompanySettings(data);
        return agencyCompanySetting.save();
    }

    updateAgencyCompanySetting(id: Schema.Types.ObjectId, data: any) {
        return AgencyCompanySettings.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteAgencyCompanySetting(id: Schema.Types.ObjectId) {
        return AgencyCompanySettings.findByIdAndRemove(id);
    }
}

export const agencyCompanySetting = new AgencyCompanySetting();
