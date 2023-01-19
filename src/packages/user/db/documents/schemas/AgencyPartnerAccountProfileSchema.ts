import mongoose, { Schema } from 'mongoose';

const { Types } = Schema;

const AgencyPartnerAccountProfileSchema: Schema = new Schema(
    {
        agencyId: { type: Types.Number, required: true },
        partnerAccountAgenciesId: { type: Types.Number, required: true },
        partnerAccountId: { type: Types.Number, required: true },
        partnerBasicProfilesId: { type: Types.ObjectId, ref: 'partnerBasicProfiles' },
        basic: {
            partnerUID: { type: Types.UUID, required: true },
            dateOfRegistration: { type: Types.Date, required: true },
            lastUpdateTimestamp: { type: Types.Date, required: true },
            profilePrivacy: { type: Types.String, required: true },
            resumeShareLevel: { type: Types.String, enum: Object.values(['release', 'private']) , required: true },
            isNotShared: { type: Types.Boolean, required: true },
        }
    },
    { strict: false, timestamps: true }
);

export default mongoose.model('AgencyPartnerAccountProfiles', AgencyPartnerAccountProfileSchema);
