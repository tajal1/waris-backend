const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class Agencies {
    public createAgency(req: any) {
        const data = { ...req.body, ...req['params'] };
        return db.Agency.createAgency(data);
    }
    public async updateAgency(req: any) {
        let model = await this.getAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.Agency.updateAgency(model, req.body);
    }
    public async patchAgency(req: any) {
        let model = await this.getAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.Agency.updateAgency(model, req.body);
    }
    public async getAgencies(req: any) {
        let query = await queryParser.parse(req);
        return db.Agency.getAgencies(query);
    }

    public async getAgency(req: any) {
        let query = await queryParser.parse(req);
        return db.Agency.getAgencyById(req?.['params']?.['id'], 'include' in query ? query.include : null);
    }

    public deleteAgency(req: any) {
        return db.Agency.deleteAgency(req.params);
    }
}
