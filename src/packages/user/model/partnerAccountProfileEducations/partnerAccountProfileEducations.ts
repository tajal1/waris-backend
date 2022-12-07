const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountProfileEducations {
    public createPartnerAccountProfileEducation(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountProfileEducation.createPartnerAccountProfileEducation(data);
    }
    public async updatePartnerAccountProfileEducation(req: any) {
        const model = await this.getPartnerAccountProfileEducation(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileEducation.updatePartnerAccountProfileEducation(model, req.body);
    }
    public async patchPartnerAccountProfileEducation(req: any) {
        const model = await this.getPartnerAccountProfileEducation(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileEducation.updatePartnerAccountProfileEducation(model, req.body);
    }
    public async getPartnerAccountProfileEducations(req: any) {
        const query = await userQueryParser.parse(req);
        return db.PartnerAccountProfileEducation.getPartnerAccountProfileEducations(query);
    }

    public async getPartnerAccountProfileEducation(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountProfileEducation.getPartnerAccountProfileEducation(query);
    }

    public deletePartnerAccountProfileEducation(req: any) {
        return db.PartnerAccountProfileEducation.deletePartnerAccountProfileEducation(req.params);
    }
}
