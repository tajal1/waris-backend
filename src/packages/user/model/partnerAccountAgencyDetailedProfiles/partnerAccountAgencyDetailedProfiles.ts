import { partnerDetail } from '../../db/documents/models/PartnerDetail';
import { AgencySchemas } from '../../../dynamicAttributeSchema/model/agencySchemas/agencySchemas';
import { CodedError, CustomError } from '../../validation/error/customError.service';
import { Op } from 'sequelize';
const mongooseTransform = require('lib-transform-to-mongoose-query');
const mongooseQueryParser = require('lib-mongoose-query');

const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');

export class PartnerAccountAgencyDetailedProfiles {
    public async createPartnerAccountAgencyDetailedProfile(req: any) {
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
        const validation = await new AgencySchemas().validateAgencySchema(data);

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
        //..
        const noSqlData = await partnerDetail.createPartnerDetail(validation);

        const sqlData = {
            partnerAccountId: data.partnerAccountId,
            agencyId: data.agencyId,
            noSQLId: String(noSqlData._id)
        };

        const mySqlReturn = await db.PartnerAccountAgencyDetailedProfile.createPartnerAccountAgencyDetailedProfile(
            sqlData
        );

        return { ...mySqlReturn.dataValues, partnerDetails: noSqlData };
    }

    public async updatePartnerAccountAgencyDetailedProfile(req: any) {
        const model = await this.getPartnerAccountAgencyDetailedProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgencyDetailedProfile.updatePartnerAccountAgencyDetailedProfile(model, req.body);
    }

    public async patchPartnerAccountAgencyDetailedProfile(req: any) {
        const model = await this.getPartnerAccountAgencyDetailedProfile(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgencyDetailedProfile.updatePartnerAccountAgencyDetailedProfile(model, req.body);
    }

    public async getPartnerAccountAgencyDetailedProfiles(req: any) {
        let noSQLtransformedQuery = await mongooseTransform.transform(req);
        let nosqlQuery = mongooseQueryParser.parse(noSQLtransformedQuery);

        let nosqlData = await partnerDetail.getPartnerDetails(nosqlQuery);

        let query = await queryParser.parse(req);
         query.where = { ...query.where, ...req.params };
        let sqlData =  db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfiles(query);

        return {...sqlData, PartnerDetail: nosqlData };
    }

    public async getPartnerAccountAgencyDetailedProfile(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile(query);
    }

    public deletePartnerAccountAgencyDetailedProfile(req: any) {
        return db.PartnerAccountAgencyDetailedProfile.deletePartnerAccountAgencyDetailedProfile(req.params);
    }
}
