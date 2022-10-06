import mongoose, { Schema } from 'mongoose';
import AgencySchema from './../schema/AgencySchema';

class AgencySchemaModel {
    async getAgencySchemaById(id: Schema.Types.ObjectId) {
        return await AgencySchema.findById(id);
    }

    async getAgencySchema(query: any) {
        return await AgencySchema.findOne(query);
    }

    async getAgencySchemas(query: any) {
        return await AgencySchema.find(query);
    }

    createAgencySchema(data: any) {
        const agencySchema = new AgencySchema(data);
        return agencySchema.save();
    }

    async updateAgencySchema(id: Schema.Types.ObjectId, data: any) {
        return await AgencySchema.findByIdAndUpdate(id, data, {
            new: true
        });
    }

    async deleteAgencySchema(id: Schema.Types.ObjectId) {
        return await AgencySchema.findByIdAndRemove(id);
    }
}

export const agencySchemas = new AgencySchemaModel();
