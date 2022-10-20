import { partnerDetail } from '../../db/documents/models/PartnerDetail';
import { AgencySchemas } from '../../../dynamicAttributeSchema/model/agencySchemas/agencySchemas';
import { CodedError, CustomError } from '../../validation/error/customError.service';
import { Op } from 'sequelize';
const mongooseTransform = require('lib-transform-to-mongoose-query');
const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');

export class PartnerAccountAgencyDetailedProfiles {
    public async createPartnerAccountAgencyDetailedProfile(req: any) {
        const partnerAccountId = req?.params?.partnerAccountId;
        const agencyId = req?.params?.agencyId;
        const data = { ...req.body, ...req.params };

        const partnerAccountAgencyDetailedProfile =
            await db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile({
                where: { [Op.and]: [{ partnerAccountId: data.partnerAccountId }, { agencyId: data.agencyId }] }
            });

        if (partnerAccountAgencyDetailedProfile?.dataValues?.noSQLId) {
            const errors: [CodedError] = [
                {
                    msg: 'Partner Account Agency Detailed Profile Already Created',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        //validation
        const validation = await new AgencySchemas().validateAgencySchema(data, 'PartnerDetailsDocSchema');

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

        const noSqlData = await partnerDetail.createPartnerDetail(validation);
        if (partnerAccountAgencyDetailedProfile) {
            const mySqlReturn = await db.PartnerAccountAgencyDetailedProfile.updatePartnerAccountAgencyDetailedProfile(
                partnerAccountAgencyDetailedProfile,
                { noSQLId: String(noSqlData._id) }
            );
            return { ...mySqlReturn.dataValues, partnerDetails: noSqlData };
        } else {
            const sqlData = {
                partnerAccountId,
                agencyId,
                noSQLId: String(noSqlData._id)
            };

            const mySqlReturn = await db.PartnerAccountAgencyDetailedProfile.createPartnerAccountAgencyDetailedProfile(
                sqlData
            );
            return { ...mySqlReturn.dataValues, partnerDetails: noSqlData };
        }
    }

    public async updatePartnerAccountAgencyDetailedProfile(req: any) {
        const data = { ...req.body, ...req.params };

        let partnerAccountAgencyDetailedProfile =
            await db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile({
                where: { [Op.and]: [{ partnerAccountId: data.partnerAccountId }, { agencyId: data.agencyId }] }
            });

        partnerAccountAgencyDetailedProfile = JSON.parse(JSON.stringify(partnerAccountAgencyDetailedProfile));

        if (!partnerAccountAgencyDetailedProfile) {
            const errors: [CodedError] = [
                {
                    msg: 'Partner Account Agency Detailed Profile Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }
        if (!partnerAccountAgencyDetailedProfile?.noSQLId) {
            const errors: [CodedError] = [
                {
                    msg: 'Partner Account Agency Detailed  Profile noSQLId Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        // validate
        const validation = await new AgencySchemas().validateAgencySchema(data, 'PartnerDetailsDocSchema');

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
        const noSqlData = await partnerDetail.updatePartnerDetail(
            partnerAccountAgencyDetailedProfile?.noSQLId,
            validation
        );

        return { ...partnerAccountAgencyDetailedProfile, partnerDetails: noSqlData };
    }

    public async patchPartnerAccountAgencyDetailedProfile(req: any) {
        const data = { ...req.body, ...req.params };

        let partnerAccountAgencyDetailedProfile =
            await db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile({
                where: { [Op.and]: [{ partnerAccountId: data.partnerAccountId }, { agencyId: data.agencyId }] }
            });

        partnerAccountAgencyDetailedProfile = JSON.parse(JSON.stringify(partnerAccountAgencyDetailedProfile));

        if (!partnerAccountAgencyDetailedProfile) {
            const errors: [CodedError] = [
                {
                    msg: 'Partner Account Agency Detailed Profile Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }
        if (!partnerAccountAgencyDetailedProfile?.noSQLId) {
            const errors: [CodedError] = [
                {
                    msg: 'Partner Account Agency Detailed  Profile noSQLId Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        // validate
        const validation = await new AgencySchemas().validateAgencySchema(data, 'PartnerDetailsDocSchema');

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
        const noSqlData = await partnerDetail.updatePartnerDetail(
            partnerAccountAgencyDetailedProfile?.noSQLId,
            validation
        );

        return { ...partnerAccountAgencyDetailedProfile, partnerDetails: noSqlData };
    }

    public async getPartnerAccountAgencyDetailedProfiles(req: any) {
        const query = await queryParser.parse(req);

        // TODO: set in static config
        const noSqlModels = {
            PartnerDetailsDoc: (query: any) => partnerDetail.getPartnerDetail(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);

        query.where = { ...query.where, ...req.params };
        let models = await db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfiles(query); //query

        if (Object.keys(noSqlTransformed).length > 0) {
            const data: any = { count: 0, rows: [] };
            models = JSON.parse(JSON.stringify(models));

            for (let index = 0; index < models.rows.length; index++) {
                const model = models.rows[index];
                const noSqlData = await noSqlTransformed.modelFunction({
                    _id: model.noSQLId,
                    ...noSqlTransformed.query
                });

                if (noSqlData !== null) {
                    data.rows[data.count] = { ...models.rows[index], [noSqlTransformed.as]: noSqlData };
                    data.count += 1;
                }
            }

            return data;
        }

        return models;
    }

    public async getPartnerAccountAgencyDetailedProfile(req: any) {
        const query = await queryParser.parse(req);

        // TODO: set in static config
        const noSqlModels = {
            PartnerDetailsDoc: (query: any) => partnerDetail.getPartnerDetail(query)
        };

        const noSqlTransformed = await mongooseTransform.transform(query, noSqlModels);

        query.where = { ...query.where, ...req.params };
        let model = await db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile(query);

        if (Object.keys(noSqlTransformed).length > 0) {
            model = JSON.parse(JSON.stringify(model));

            const noSqlData = await noSqlTransformed.modelFunction({
                _id: model.noSQLId,
                ...noSqlTransformed.query
            });

            if (!noSqlData) {
                return {};
            }

            model = { ...model, [noSqlTransformed.as]: noSqlData };
        }

        return model;
    }

    public async deletePartnerAccountAgencyDetailedProfile(req: any) {
        const data = { ...req.body, ...req.params };

        const partnerAccountAgencyDetailedProfile =
            await db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile({
                where: { [Op.and]: [{ partnerAccountId: data.partnerAccountId }, { agencyId: data.agencyId }] }
            });
        if (!partnerAccountAgencyDetailedProfile) {
            const errors: [CodedError] = [
                {
                    msg: 'Partner Account Agency Detailed Profile Not Found',
                    code: '5000',
                    attribute: null
                }
            ];

            throw new CustomError(errors);
        }

        if (partnerAccountAgencyDetailedProfile?.dataValues?.noSQLId) {
            await partnerDetail.deletePartnerDetail(partnerAccountAgencyDetailedProfile?.dataValues?.noSQLId);
        }
        const mySqlReturn = await db.PartnerAccountAgencyDetailedProfile.deletePartnerAccountAgencyDetailedProfile(
            req.params
        );

        return { ...mySqlReturn };
    }
}
