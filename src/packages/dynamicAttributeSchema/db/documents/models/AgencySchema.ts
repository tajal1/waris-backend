import { Schema } from 'mongoose';
import AgencySchemas from '../schemas/AgencySchema';

export class AgencySchema {
    public static getModelById(id: Schema.Types.ObjectId, include?: any) {
        return AgencySchemas.findById(id);
    }

    public static getModel(query: any) {
        if (Array.isArray(query)) {
            return AgencySchemas.aggregate(query);
        } else {
            return AgencySchemas.findOne(query);
        }
    }

    public static getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return AgencySchemas.aggregate(query);
        } else {
            return AgencySchemas.find(query);
        }
    }

    public static createModel(data: any, transaction?: any) {
        const agencySchema = new AgencySchemas(data);
        return agencySchema.save();
    }

    public static updateModel(id: Schema.Types.ObjectId, data: any, transaction?: any) {
        return AgencySchemas.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    public static deleteModel(id: Schema.Types.ObjectId, transaction?: any) {
        return AgencySchemas.findByIdAndRemove(id);
    }
}
