import AgencyCompanySettings from '../schemas/AgencyCompanySettingSchema';

class AgencyCompanySetting {
    getAgencyCompanySettingById(id) {
        return AgencyCompanySettings.findById(id);
    }

    getAgencyCompanySetting(query) {
        return AgencyCompanySettings.findOne(query);
    }

    getAgencyCompanySettings(query) {
        return AgencyCompanySettings.find(query);
    }

    createAgencyCompanySetting(data) {
        const agencyCompanySetting = new AgencyCompanySettings(data);
        return agencyCompanySetting.save();
    }

    updateAgencyCompanySetting(id, data) {
        return AgencyCompanySettings.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteAgencyCompanySetting(id) {
        return AgencyCompanySettings.findByIdAndRemove(id);
    }
}

export const agencyCompanySetting = new AgencyCompanySetting();
