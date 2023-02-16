import { Schema } from 'mongoose';
import JobSchema from './../schemas/JobSchema';

class JobModel {
    getModelById(id: Schema.Types.ObjectId, include?: any) {
        return JobSchema.findById(id);
    }

    getModel(query: any) {
        if (Array.isArray(query)) {
            return JobSchema.aggregate(query);
        } else {
            return JobSchema.findOne(query);
        }
    }

    getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return JobSchema.aggregate(query);
        } else {
            return JobSchema.find(query);
        }
    }

    createModel(data: any, transaction?: any) {
        const job = new JobSchema(data);
        return job.save();
    }

    updateModel(id: Schema.Types.ObjectId, data: any, transaction?: any) {
        return JobSchema.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteModel(id: Schema.Types.ObjectId, transaction?: any) {
        return JobSchema.findByIdAndRemove(id);
    }
}

export const job = new JobModel();
