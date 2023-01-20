import mongoose, { Schema } from 'mongoose';

const { Types } = Schema;

const AgencyCompanySettingSchema: Schema = new Schema(
    {
        agencyId: { type: Types.Number, required: true },
        authorAgentAccountAgencyId: { type: Types.Number, required: true },
        lastUpdateAgentAccountAgencyId: { type: Types.Number, required: true },
        companyName: { type: Types.String, required: true },
        serviceName: { type: Types.String, required: true },
        serviceLogo: { type: Types.String, required: true },
        headerImage: { type: Types.String, required: true },
        zipCode: { type: Types.String, required: true },
        addressLine1: { type: Types.String, required: true },
        addressLine2: { type: Types.String, required: true },
        phone: { type: Types.String, required: true },
        fax: { type: Types.String, required: true },
        email: { type: Types.String, required: true },
        accountingPeriodStart: { type: Types.Date, required: true },
        accountingPeriodEnd: { type: Types.Date, required: true },
        fractionalRounding: { type: Types.String, enum: Object.values(['nearest', 'ceil', 'floor']), required: true },
        monthlyWorkingDays: { type: Types.Number, required: true },
        humanResourceDesignation: { type: Types.String, required: true },
        employeeDesignation: { type: Types.String, required: true },
        colorScheme: { type: Types.Mixed, required: true }
    },
    { strict: false, timestamps: true }
);

export default mongoose.model('AgencyCompanySetting', AgencyCompanySettingSchema);
