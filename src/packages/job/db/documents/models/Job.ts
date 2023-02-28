import { Schema } from 'mongoose';
import JobSchema from './../schemas/JobSchema';

export class Job {
    public static getModelById(id: Schema.Types.ObjectId, include?: any) {
        return JobSchema.findById(id);
    }

    public static getModel(query: any) {
        if (Array.isArray(query)) {
            return JobSchema.aggregate(query);
        } else {
            return JobSchema.findOne(query);
        }
    }

    public static getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return JobSchema.aggregate(query);
        } else {
            return JobSchema.find(query);
        }
    }

    public static createModel(data: any, transaction?: any) {
        const job = new JobSchema(data);
        return job.save();
    }

    public static updateModel(id: Schema.Types.ObjectId, data: any, transaction?: any) {
        return JobSchema.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    public static deleteModel(id: Schema.Types.ObjectId, transaction?: any) {
        return JobSchema.findByIdAndRemove(id);
    }
}
