import mongoose, { Schema } from 'mongoose';

const AgencyCompanySettingSchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('AgencyCompanySetting', AgencyCompanySettingSchema);
