import mongoose, { Schema } from 'mongoose';

const JobDetailsDocSchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('JobDetailsDocs', JobDetailsDocSchema);
