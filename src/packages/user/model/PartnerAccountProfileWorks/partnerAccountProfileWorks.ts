const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountProfileWorks {
    public createPartnerAccountProfileWork(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountProfileWork.createPartnerAccountProfileWork(data);
    }
    public async updatePartnerAccountProfileWork(req: any) {
        const model = await this.getPartnerAccountProfileWork(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileWork.updatePartnerAccountProfileWork(model, req.body);
    }
    public async patchPartnerAccountProfileWork(req: any) {
        const model = await this.getPartnerAccountProfileWork(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountProfileWork.updatePartnerAccountProfileWork(model, req.body);
    }
    public async getPartnerAccountProfileWorks(req: any) {
        const query = await userQueryParser.parse(req);
        return db.PartnerAccountProfileWork.getPartnerAccountProfileWorks(query);
    }

    public async getPartnerAccountProfileWork(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountProfileWork.getPartnerAccountProfileWork(query);
    }

    public deletePartnerAccountProfileWork(req: any) {
        return db.PartnerAccountProfileWork.deletePartnerAccountProfileWork(req.params);
    }
}
