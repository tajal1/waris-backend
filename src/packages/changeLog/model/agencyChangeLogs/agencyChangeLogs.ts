const db = require('../../db/models');
const changeLogQueryParser = require('../../queryParser/queryParser');
export class AgencyChangeLogs {
    public createAgencyChangeLog(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgencyChangeLog.createAgencyChangeLog(data);
    }
    public async updateAgencyChangeLog(req: any) {
        const model = await this.getAgencyChangeLog(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyChangeLog.updateAgencyChangeLog(model, req.body);
    }
    public async patchAgencyChangeLog(req: any) {
        const model = await this.getAgencyChangeLog(req);
        if (model === null) return Promise.resolve(null);
        return db.AgencyChangeLog.updateAgencyChangeLog(model, req.body);
    }
    public async getAgencyChangeLogs(req: any) {
        const query = await changeLogQueryParser.parse(req);
        return db.AgencyChangeLog.getAgencyChangeLogs(query);
    }

    public async getAgencyChangeLog(req: any) {
        const query = await changeLogQueryParser.parse(req);
        return db.AgencyChangeLog.getAgencyChangeLogById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteAgencyChangeLog(req: any) {
        return db.AgencyChangeLog.deleteAgencyChangeLog(req.params);
    }
}
