import { Schema } from 'mongoose';
import JobSchema from './../schemas/JobSchema';

class JobModel {
    getJobById(id: Schema.Types.ObjectId) {
        return JobSchema.findById(id);
    }

    getJob(query: any) {
        if (Array.isArray(query)) {
            return JobSchema.aggregate(query);
        } else {
            return JobSchema.findOne(query);
        }
    }

    getJobs(query: any) {
        if (Array.isArray(query)) {
            return JobSchema.aggregate(query);
        } else {
            return JobSchema.find(query);
        }
    }

    createJob(data: any) {
        const job = new JobSchema(data);
        return job.save();
    }

    updateJob(id: Schema.Types.ObjectId, data: any) {
        return JobSchema.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteJob(id: Schema.Types.ObjectId) {
        return JobSchema.findByIdAndRemove(id);
    }
}

export const job = new JobModel();
