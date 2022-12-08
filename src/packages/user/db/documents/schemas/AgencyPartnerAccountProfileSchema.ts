import mongoose, { Schema } from 'mongoose';

const AgencyPartnerAccountProfileSchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('AgencyPartnerAccountProfiles', AgencyPartnerAccountProfileSchema);
