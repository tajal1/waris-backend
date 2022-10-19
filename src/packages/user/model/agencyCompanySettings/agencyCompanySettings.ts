import { AgencySchemas } from '../../../dynamicAttributeSchema/model/agencySchemas/agencySchemas';
import { companySettingsDoc } from '../../db/documents/models/CompanySettingsDoc';
import { CodedError, CustomError } from '../../validation/error/customError.service';

const mongooseTransform = require('lib-transform-to-mongoose-query');
const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');

export class AgencyCompanySettings {
    public async createAgencyCompanySetting(req: any) {
        const data = { ...req.body, ...req.params };

        const agencyCompanySetting = await db.AgencyCompanySetting.getAgencyCompanySetting({
            where: { agencyId: data.agencyId }
        });

        if (agencyCompanySetting?.dataValues?.noSqlId) {
            const errors: [CodedError] = [
                {
                    msg: 'Agency company setting already created',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        //validation
        const validation = await new AgencySchemas().validateAgencySchema(data, 'CompanySettingsDocSchema');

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

        const noSqlData = await companySettingsDoc.createCompanySettingsDoc(validation);

        if (agencyCompanySetting) {
            const mySqlReturn = await db.AgencyCompanySetting.updateAgencyCompanySetting(agencyCompanySetting, {
                noSqlId: String(noSqlData._id)
            });

            return { ...mySqlReturn.dataValues, partnerDetails: noSqlData };
        } else {
            const sqlData = {
                agencyId: req.params.agencyId,
                noSqlId: String(noSqlData._id)
            };

            const mySqlReturn = await db.AgencyCompanySetting.createAgencyCompanySetting(sqlData);
            return { ...mySqlReturn.dataValues, partnerDetails: noSqlData };
        }
    }

    public async updateAgencyCompanySetting(req: any) {
        const data = { ...req.body, ...req.params };

        let agencyCompanySetting = await db.AgencyCompanySetting.getAgencyCompanySetting({
            where: { agencyId: data.agencyId }
        });

        agencyCompanySetting = JSON.parse(JSON.stringify(agencyCompanySetting));

        if (!agencyCompanySetting) {
            const errors: [CodedError] = [
                {
                    msg: 'AgencyCompanySetting Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        if (!agencyCompanySetting?.noSqlId) {
            const errors: [CodedError] = [
                {
                    msg: 'AgencyCompanySetting noSqlId Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        // validate
        const validation = await new AgencySchemas().validateAgencySchema(data, 'CompanySettingsDocSchema');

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
        const noSqlData = await companySettingsDoc.updateCompanySettingsDoc(agencyCompanySetting?.noSqlId, validation);

        return { ...agencyCompanySetting, companySettingsDoc: noSqlData };
    }

    public async patchAgencyCompanySetting(req: any) {
        const data = { ...req.body, ...req.params };

        let agencyCompanySetting = await db.AgencyCompanySetting.getAgencyCompanySetting({
            where: { agencyId: data.agencyId }
        });

        agencyCompanySetting = JSON.parse(JSON.stringify(agencyCompanySetting));

        if (!agencyCompanySetting) {
            const errors: [CodedError] = [
                {
                    msg: 'AgencyCompanySetting Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        if (!agencyCompanySetting?.noSqlId) {
            const errors: [CodedError] = [
                {
                    msg: 'AgencyCompanySetting noSqlId Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        // validate
        const validation = await new AgencySchemas().validateAgencySchema(data, 'CompanySettingsDocSchema');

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
        const noSqlData = await companySettingsDoc.updateCompanySettingsDoc(agencyCompanySetting?.noSqlId, validation);

        return { ...agencyCompanySetting, companySettingsDoc: noSqlData };
    }

    public async getAgencyCompanySettings(req: any) {
        const query = await queryParser.parse(req);

        // TODO: set in static config
        const noSqlModels = {
            CompanySettingsDoc: (query: any) => companySettingsDoc.getCompanySettingsDoc(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);
        query.where = { ...query.where, ...req.params };
        let models = await db.AgencyCompanySetting.getAgencyCompanySettings(query);

        if (Object.keys(noSqlTransformed).length > 0) {
            const data: any = {count: 0, rows: []};
            models = JSON.parse(JSON.stringify(models));

            for (let index = 0; index < models.rows.length; index++) {
                const model = models.rows[index];
                const noSqlData = await noSqlTransformed.modelFunction({
                    _id: model.noSqlId,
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

    public async getAgencyCompanySetting(req: any) {
        const query = await queryParser.parse(req);

        // TODO: set in static config
        const noSqlModels = {
            CompanySettingsDoc: (query: any) => companySettingsDoc.getCompanySettingsDoc(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);
        query.where = { ...query.where, ...req.params };
        let model = await db.AgencyCompanySetting.getAgencyCompanySetting(query);

        if (Object.keys(noSqlTransformed).length > 0) {
            model = JSON.parse(JSON.stringify(model));

            const noSqlData = await noSqlTransformed.modelFunction({
                _id: model.noSqlId,
                ...noSqlTransformed.query
            });

            if (!noSqlData) {
                return {};
            }

            model = { ...model, [noSqlTransformed.as]: noSqlData };
        }

        return model;
    }

    public async deleteAgencyCompanySetting(req: any) {
        const data = { ...req.body, ...req.params };

        const agencyCompanySetting = await db.AgencyCompanySetting.getAgencyCompanySetting({
            where: { agencyId: data.agencyId }
        });

        if (!agencyCompanySetting) {
            const errors: [CodedError] = [
                {
                    msg: 'AgencyCompanySetting Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        if (agencyCompanySetting?.dataValues?.noSqlId) {
            await companySettingsDoc.deleteCompanySettingsDoc(agencyCompanySetting?.dataValues?.noSqlId);
        }
        const mySqlReturn = await db.AgencyCompanySetting.deleteAgencyCompanySetting(req.params);

        return { ...mySqlReturn };
    }
}
