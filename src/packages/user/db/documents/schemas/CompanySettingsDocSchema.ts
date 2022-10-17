import mongoose, { Schema } from 'mongoose';

const CompanySettingsDocSchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('CompanySettingsDocSchemas', CompanySettingsDocSchema);
