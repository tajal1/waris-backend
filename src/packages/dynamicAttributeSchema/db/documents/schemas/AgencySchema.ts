import mongoose, { Schema } from 'mongoose';

const { Types } = Schema;

const itemSchema: Schema = new Schema({
    name: Types.String,
    displayName: Types.String,
    assignment: Types.String,
    type: Types.String,
    defaultValue: Types.String,
    choices: [Types.String],
    validation: Types.String,
    evaluationFormula: Types.String,
    isEditable: Types.Boolean,
    isOrSearch: Types.Boolean,
    isAndSearch: Types.Boolean,
    isDisabled: Types.Boolean,
    isDisplay: Types.Boolean,
    isDeletable: Types.Boolean,
    isDefault: Types.Boolean,
    section: [Types.String],
    page: Types.String,
    placeholder: Types.String,
    hint: Types.String
});

const AgencySchema: Schema = new Schema(
    {
        agencyId: { type: Types.Number, required: true },
        JobDocSchema: [itemSchema],
        AgencyCompanySettingDocSchema: [itemSchema],
        AgencyPartnerAccountProfileDocSchema: [itemSchema]
    },
    { strict: false, timestamps: true }
);

export default mongoose.model('AgencySchema', AgencySchema);
