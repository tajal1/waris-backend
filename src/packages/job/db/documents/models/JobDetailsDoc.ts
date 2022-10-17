import { Schema } from 'mongoose';
import JobDetailsDocs from '../schemas/JobDetailsDocSchema';

class JobDetailsDoc {
    getJobDetailsDocById(id: Schema.Types.ObjectId) {
        return JobDetailsDocs.findById(id);
    }

    getJobDetailsDoc(query: any) {
        return JobDetailsDocs.findOne(query);
    }

    getJobDetailsDocs(query: any) {
        console.log('getJobDetailsDocs query---', query);
        return JobDetailsDocs.find(query);
    }

    createJobDetailsDoc(data: any) {
        const agencySchema = new JobDetailsDocs(data);
        return agencySchema.save();
    }

    updateJobDetailsDoc(id: Schema.Types.ObjectId, data: any) {
        return JobDetailsDocs.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteJobDetailsDoc(id: Schema.Types.ObjectId) {
        return JobDetailsDocs.findByIdAndRemove(id);
    }
}

export const jobDetailsDoc = new JobDetailsDoc();
