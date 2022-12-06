const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class Agencies {
    public createAgency(req: any) {
        const data = { ...req.body, ...req.params };
        return db.Agency.createAgency(data);
    }
    public async updateAgency(req: any) {
        const model = await this.getAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.Agency.updateAgency(model, req.body);
    }
    public async patchAgency(req: any) {
        const model = await this.getAgency(req);
        if (model === null) return Promise.resolve(null);
        return db.Agency.updateAgency(model, req.body);
    }
    public async getAgencies(req: any) {
        const query = await userQueryParser.parse(req);
        return db.Agency.getAgencies(query);
    }

    public async getAgency(req: any) {
        const query = await userQueryParser.parse(req);
        return db.Agency.getAgencyById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteAgency(req: any) {
        return db.Agency.deleteAgency(req.params);
    }
}
