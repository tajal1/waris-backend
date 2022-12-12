const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgencyClients {
    public createAgencyClient(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyClient.createAgencyClient(data);
    }
    public async updateAgencyClient(req: any) {
        const model = await this.getAgencyClient(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClient.updateAgencyClient(model, req.body);
    }
    public async patchAgencyClient(req: any) {
        const model = await this.getAgencyClient(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyClient.updateAgencyClient(model, req.body);
    }
    public async getAgencyClients(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClient.getAgencyClients(query);
    }

    public async getAgencyClient(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgencyClient.getAgencyClient(query);
    }

    public deleteAgencyClient(req: any) {
        return db.AgencyClient.deleteAgencyClient(req.params);
    }
}
