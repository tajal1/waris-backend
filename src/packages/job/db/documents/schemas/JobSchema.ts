import mongoose, { Schema } from 'mongoose';

const JobSchema: Schema = new Schema({}, { strict: false, timestamps: true });

export default mongoose.model('Jobs', JobSchema);
