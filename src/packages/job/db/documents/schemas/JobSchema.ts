import mongoose, { Schema } from 'mongoose';
const { Types } = Schema;

const JobSchema: Schema = new Schema(
    {
        agencyId: { type: Types.Number, required: true },
        agencyClientId: { type: Types.Number, required: true },
        clientName: { type: Types.String, required: true },
        agencyClientContactId: { type: Types.Number, required: true },
        jobUID: { type: Types.String, required: true },
        authorAgentAccountAgencyId: { type: Types.Number, required: true },
        lastUpdateAgentAccountAgencyId: { type: Types.Number, required: false },
        url: { type: Types.String, required: true }
    },
    { strict: false, timestamps: true }
);

export default mongoose.model('Jobs', JobSchema);
