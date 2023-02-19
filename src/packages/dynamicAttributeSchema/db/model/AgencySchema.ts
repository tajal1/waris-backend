import { Schema } from 'mongoose';
import AgencySchema from './../schema/AgencySchema';

class AgencySchemaModel {
    getModelById(id: Schema.Types.ObjectId) {
        return AgencySchema.findById(id);
    }

    getModel(query: any) {
        if (Array.isArray(query)) {
            return AgencySchema.aggregate(query);
        } else {
            return AgencySchema.findOne(query);
        }
    }

    getModelCollection(query: any) {
        if (Array.isArray(query)) {
            return AgencySchema.aggregate(query);
        } else {
            return AgencySchema.find(query);
        }
    }

    createModel(data: any) {
        const agencySchema = new AgencySchema(data);
        return agencySchema.save();
    }

    updateModel(id: Schema.Types.ObjectId, data: any) {
        return AgencySchema.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteModel(id: Schema.Types.ObjectId) {
        return AgencySchema.findByIdAndRemove(id);
    }
}

export const agencySchemas = new AgencySchemaModel();
