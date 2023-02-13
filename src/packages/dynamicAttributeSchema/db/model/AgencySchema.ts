import { Schema } from 'mongoose';
import AgencySchema from './../schema/AgencySchema';

class AgencySchemaModel {
    getAgencySchemaById(id: Schema.Types.ObjectId) {
        return AgencySchema.findById(id);
    }

    getAgencySchema(query: any) {
        if (Array.isArray(query)) {
            return AgencySchema.aggregate(query);
        } else {
            return AgencySchema.findOne(query);
        }
    }

    getAgencySchemas(query: any) {
        if (Array.isArray(query)) {
            return AgencySchema.aggregate(query);
        } else {
            return AgencySchema.find(query);
        }
    }

    createAgencySchema(data: any) {
        const agencySchema = new AgencySchema(data);
        return agencySchema.save();
    }

    updateAgencySchema(id: Schema.Types.ObjectId, data: any) {
        return AgencySchema.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    deleteAgencySchema(id: Schema.Types.ObjectId) {
        return AgencySchema.findByIdAndRemove(id);
    }
}

export const agencySchemas = new AgencySchemaModel();
