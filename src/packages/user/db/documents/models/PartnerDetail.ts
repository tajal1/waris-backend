import mongoose, { Schema } from 'mongoose';
import CompanySettingsDocs from './../schemas/CompanySettingsDocSchema';

class CompanySettingsDoc {
    getCompanySettingsDocById(id: Schema.Types.ObjectId) {
        return CompanySettingsDocs.findById(id);
    }

    getCompanySettingsDoc(query: any) {
        return CompanySettingsDocs.findOne(query);
    }

    getCompanySettingsDocs(query: any) {
        return CompanySettingsDocs.find(query);
    }

    createCompanySettingsDoc(data: any) {
        const agencySchema = new CompanySettingsDocs(data);
        return agencySchema.save();
    }

    updateCompanySettingsDoc(id: Schema.Types.ObjectId, data: any) {
        return CompanySettingsDocs.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteCompanySettingsDoc(id: Schema.Types.ObjectId) {
        return CompanySettingsDocs.findByIdAndRemove(id);
    }
}

export const companySettingsDoc = new CompanySettingsDoc();
