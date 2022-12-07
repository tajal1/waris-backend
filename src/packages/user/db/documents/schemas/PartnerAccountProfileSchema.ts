import mongoose, { Schema } from 'mongoose';

export const PartnerAccountProfileSchema: Schema = new Schema(
    {
        partnerAccountId: { type: Number, required: true, unique: true },
        partnerAccountBasicProfiles: [
            {
                document: { type: String, required: true },
                agencyId: { type: Array, required: true },
                corporateName: { type: String, required: true },
                firstName: { type: String, required: true },
                lastName: { type: String, required: true },
                address: { type: String, required: true },
                zipCode: { type: String, required: true },
                phone: { type: String, required: true },
                sex: { type: String, required: true }
            }
        ],
        partnerAccountAgencyDetailedProfiles: { type: Array }
    },
    { strict: true, timestamps: true }
);

export default mongoose.model('PartnerAccountProfile', PartnerAccountProfileSchema);
