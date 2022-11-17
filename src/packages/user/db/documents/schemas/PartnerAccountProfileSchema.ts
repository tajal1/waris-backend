import mongoose, { Schema } from 'mongoose';

export const PartnerAccountProfileSchema: Schema = new Schema(
    {
        partnerAccountId: { type: Number, required: true, unique: true },
        partnerAccountBasicProfiles: [],
        partnerAccountAgencyDetailedProfiles: [],
    },
    { strict: false, timestamps: true }
);

export default mongoose.model('PartnerAccountProfile', PartnerAccountProfileSchema);
