import { CodedError, CustomError } from '../../../user/validation/error/customError.service';
import { AgencySchemas } from '../../../dynamicAttributeSchema/model/agencySchemas/agencySchemas';
import { jobDetailsDoc } from '../../db/documents/models/JobDetailsDoc';
import { partnerDetail } from '../../../user/db/documents/models/PartnerDetail';
import { v4 as uuidv4 } from 'uuid';
const mongoose = require('mongoose');
const mongooseTransform = require('lib-transform-to-mongoose-query');
const db = require('../../db/models');
const jobQueryParser = require('../../queryParser/queryParser');

export class Jobs {
    public async createJob(req: any) {
        const data = { ...req.body, ...req.params };
        const agencyId = data.agencyId;
        const agencyClientId = data.agencyClientId;
        const authorAgentAccountAgencyId = data.authorAgentAccountAgencyId;
        const lastUpdateAgentAccountAgencyId = data.lastUpdateAgentAccountAgencyId;
        const validation = await new AgencySchemas().validateAgencySchema(data, 'JobDetailsDocSchema');

        if (!validation) {
            const errors: [CodedError] = [
                {
                    msg: 'Validation failed',
                    code: '4000',
                    attribute: null
                }
            ];
            throw new CustomError(errors);
        }

        const noSqlData = await jobDetailsDoc.createJobDetailsDoc(validation);

        const sqlData = {
            noSqlId: String(noSqlData._id),
            agencyId,
            agencyClientId,
            authorAgentAccountAgencyId,
            lastUpdateAgentAccountAgencyId,
            jobUID: uuidv4()
        };

        const mySqlReturn = await db.Job.createJob(sqlData);
        return { ...mySqlReturn.dataValues, JobDetailsDocs: noSqlData };
    }

    public async updateJob(req: any) {
        const data = { ...req.body, ...req.params };
        const id = data.id;
        let job = await db.Job.getJob({
            where: { id }
        });

        job = JSON.parse(JSON.stringify(job));

        if (!job) {
            const errors: [CodedError] = [
                {
                    msg: 'job Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        if (!job?.dataValues?.noSqlId) {
            const errors: [CodedError] = [
                {
                    msg: 'job noSqlId Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        // validate
        const validation = await new AgencySchemas().validateAgencySchema(data, 'JobDetailsDocSchema');

        if (!validation) {
            const errors: [CodedError] = [
                {
                    msg: 'Validation failed',
                    code: '4000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        // update nosql data => merge old and new sent data
        const noSqlData = await jobDetailsDoc.updateJobDetailsDoc(job?.dataValues?.noSqlId, validation);

        return { ...job, jobDetailsDocs: noSqlData };
    }

    public async patchJob(req: any) {
        const data = { ...req.body, ...req.params };
        const id = data.id;
        let job = await db.Job.getJob({
            where: { id }
        });

        job = JSON.parse(JSON.stringify(job));

        if (!job) {
            const errors: [CodedError] = [
                {
                    msg: 'job Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        if (!job?.dataValues?.noSqlId) {
            const errors: [CodedError] = [
                {
                    msg: 'job noSqlId Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        // validate
        const validation = await new AgencySchemas().validateAgencySchema(data, 'JobDetailsDocSchema');

        if (!validation) {
            const errors: [CodedError] = [
                {
                    msg: 'Validation failed',
                    code: '4000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }
        // update nosql data => merge old and new sent data
        const noSqlData = await jobDetailsDoc.updateJobDetailsDoc(job?.dataValues?.noSqlId, validation);

        return { ...job, jobDetailsDocs: noSqlData };
    }

    public async getJobs(req: any) {
        const query = await jobQueryParser.parse(req);

        // TODO: set in static config
        const noSqlModels = {
            JobDetailsDoc: (query: any) => jobDetailsDoc.getJobDetailsDoc(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);
        query.where = { ...query.where, ...req.params };
        let models = await db.Job.getJobs(query); //query

        if (Object.keys(noSqlTransformed).length > 0) {
            const data: any = {count: 0, rows: []};
            models = JSON.parse(JSON.stringify(models));

            for (let index = 0; index < models.rows.length; index++) {
                const model = models.rows[index];
                const noSqlData = await noSqlTransformed.modelFunction({
                    _id: mongoose.Types.ObjectId(model.noSqlId),
                    ...noSqlTransformed.query
                });

                if (noSqlData !== null) {
                    data.rows[data.count] = {...models.rows[index], [noSqlTransformed.as]: noSqlData};
                    data.count += 1;
                }
            }

            return data;
        }

        return models;
    }

    public async getJob(req: any) {
        const query = await jobQueryParser.parse(req);

        // TODO: set in static config
        const noSqlModels = {
            JobDetailsDoc: (query: any) => jobDetailsDoc.getJobDetailsDoc(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);
        query.where = { ...query.where, ...req.params };
        let model = await db.Job.getJob(query);

        if (Object.keys(noSqlTransformed).length > 0) {
            model = JSON.parse(JSON.stringify(model));
            
            const noSqlData = await noSqlTransformed.modelFunction({
                _id: mongoose.Types.ObjectId(model.noSqlId),
                ...noSqlTransformed.query
            });

            if (!noSqlData) {
                return {};
            }

            model = { ...model, [noSqlTransformed.as]: noSqlData };
        }

        return model;
    }

    public async deleteJob(req: any) {
        const data = { ...req.body, ...req.params };
        const id = data.id;
        const job = await db.Job.getJob({
            where: { id }
        });

        if (!job) {
            const errors: [CodedError] = [
                {
                    msg: 'job Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        if (job?.dataValues?.noSqlId) {
            await jobDetailsDoc.deleteJobDetailsDoc(job?.dataValues?.noSqlId);
        }
        const mySqlReturn = await db.Job.deleteJob(req.params);

        return { ...mySqlReturn };
    }
}
