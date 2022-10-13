import mongoose, { Schema } from 'mongoose';

const PartnerDetailSchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('PartnerDetails', PartnerDetailSchema);
