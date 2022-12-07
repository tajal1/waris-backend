import mongoose, { Schema } from 'mongoose';

const AgencySchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('AgencySchema', AgencySchema);
