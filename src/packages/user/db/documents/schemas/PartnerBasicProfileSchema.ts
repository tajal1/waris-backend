import mongoose, { Schema } from 'mongoose'

const { Types } = Schema
const FKHelper = (model: mongoose.Model<any, unknown, unknown, unknown, any>, id: { toString: () => any }) => {
    return new Promise((resolve, reject) => {
        model.findOne({ _id: id }, (err: any, result: any) => {
            if (result) {
                return resolve(true)
            } else return reject(new Error(`FK Constraint 'checkObjectsExists' for '${id.toString()}' failed`))
        })
    })
}
const PartnerBasicProfileSchema: Schema = new Schema(
    {
        partnerId: { type: Types.Number, required: true },
        email: { type: Types.String, required: true },
        partnerAccountAgencyProfileIds: [
            {
                type: Types.ObjectId,
                ref: 'AgencyPartnerAccountProfiles',
                required: true,
                validate: {
                    isAsync: true,
                    validator: function (id: { toString: () => any }) {
                        return FKHelper(mongoose.model('AgencyPartnerAccountProfiles'), id)
                    },
                    message: "Tag doesn't exist"
                }
            }
        ],
        firstName: { type: Types.String, required: true },
        lastName: { type: Types.String, required: true },
        firstNameFurigana: { type: Types.String, required: true },
        lastNameFurigana: { type: Types.String, required: true },
        corporateIdentity: { type: Types.String, required: true },
        dateOfBirth: { type: Types.Date, required: true },
        sex: { type: Types.String, required: true },
        zipCode: { type: Types.String, required: true },
        prefecture: { type: Types.String, required: true },
        address: { type: Types.String, required: true },
        nearestStation: { type: Types.String, required: true },
        phone: { type: Types.String, required: true },
        portfolioURL: { type: Types.String, required: true },
        qualifications: { type: Types.Array, required: true },
        highestDegree: { type: Types.String, required: true },
        educations: [
            {
                degree: { type: Types.String, required: true },
                enrollmentYear: { type: Types.String, required: true },
                passingYear: { type: Types.String, required: true },
                school: { type: Types.String, required: true },
                department: { type: Types.String, required: true }
            }
        ],
        workExperiences: [
            {
                joiningDate: { type: Types.Date, required: true },
                leavingDate: { type: Types.Date, required: true },
                company: { type: Types.String, required: true },
                position: { type: Types.String, required: true },
                overview: { type: Types.String, required: true }
            }
        ]
    },
    { strict: true, timestamps: true }
)

export default mongoose.model('PartnerBasicProfiles', PartnerBasicProfileSchema)
