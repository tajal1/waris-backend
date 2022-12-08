import mongoose, { Schema } from 'mongoose';

const PartnerAccountBasicProfileSchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('PartnerAccountBasicProfiles', PartnerAccountBasicProfileSchema);
