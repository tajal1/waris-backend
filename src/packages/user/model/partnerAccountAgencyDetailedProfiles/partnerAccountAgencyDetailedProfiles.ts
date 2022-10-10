import {partnerDetail} from "../../db/documents/models/PartnerDetail";
import {AgencySchemas} from "../../../dynamicAttributeSchema/model/agencySchemas/agencySchemas";
import {CodedError, CustomError} from "../../validation/error/customError.service";
import {Op} from "sequelize";

const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');

export class PartnerAccountAgencyDetailedProfiles {
    public async createPartnerAccountAgencyDetailedProfile(req: any) {
        const data = {...req.body, ...req.params};
        // ......
        const partnerAccountAgencyDetailedProfile = await db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile({
            where: {[Op.and]: [{partnerAccountId: data.partnerAccountId}, {agencyId: data.agencyId}]}
        });
        console.log("partnerAccountAgencyDetailedProfile----", partnerAccountAgencyDetailedProfile)
        if (partnerAccountAgencyDetailedProfile && partnerAccountAgencyDetailedProfile?.dataValues?.noSQLId) {
            const errors: [CodedError] = [{
                msg: 'Partner Account Agency Detailed Profile Already Created', code: '5000'
            }];

            throw new CustomError(errors);
        }
        // validate ...
        let agencySchemas = new AgencySchemas();
        let validation = await agencySchemas.validateAgencySchema(req, data, "PartnerDetailsDocSchema")
        console.log("validation--", validation)
        if (!validation) {
            const errors: [CodedError] = [{
                msg: 'Validation failed', code: '4000'
            }];

            throw new CustomError(errors);
        }
        // .....

        let mongoData = await partnerDetail.createPartnerDetail(data);
        console.log("mongoData----", mongoData)
        let sqlData = {
            partnerAccountId: data.partnerAccountId, agencyId: data.agencyId, noSQLId: String(mongoData._id)
        }
        // await getPartnerAccountAgencyDetailedProfiles();
        console.log("sqlData", sqlData);
        try {
            let mySqlReturn = await db.PartnerAccountAgencyDetailedProfile.createPartnerAccountAgencyDetailedProfile(sqlData);
            console.log("mySqlReturn----", mySqlReturn);
            return {...mySqlReturn.dataValues, partnerDetails: mongoData};
        }catch (e) {
            console.log("mySqlReturn error ----", e);
            const errors: [CodedError] = [{
                msg: ' failed', code: '4004'
            }];

            throw new CustomError(errors);
        }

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
        const query = await queryParser.parse(req);
        query.where = {...query.where, ...req.params};
        return db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfiles(query);
    }

    public async getPartnerAccountAgencyDetailedProfile(req: any) {
        const query = await queryParser.parse(req);
        query.where = {...query.where, ...req.params};
        return db.PartnerAccountAgencyDetailedProfile.getPartnerAccountAgencyDetailedProfile(query);
    }

    public deletePartnerAccountAgencyDetailedProfile(req: any) {
        return db.PartnerAccountAgencyDetailedProfile.deletePartnerAccountAgencyDetailedProfile(req.params);
    }
}
