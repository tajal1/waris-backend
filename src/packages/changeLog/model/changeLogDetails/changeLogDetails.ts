const db = require('../../db/models');
const changeLogQueryParser = require('../../queryParser/queryParser');
export class ChangeLogDetails {
    public createChangeLogDetail(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ChangeLogDetail.createChangeLogDetail(data);
    }
    public async updateChangeLogDetail(req: any) {
        const model = await this.getChangeLogDetail(req);
        if (model === null) return Promise.resolve(null);
        return db.ChangeLogDetail.updateChangeLogDetail(model, req.body);
    }
    public async patchChangeLogDetail(req: any) {
        const model = await this.getChangeLogDetail(req);
        if (model === null) return Promise.resolve(null);
        return db.ChangeLogDetail.updateChangeLogDetail(model, req.body);
    }
    public async getChangeLogDetails(req: any) {
        const query = await changeLogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ChangeLogDetail.getChangeLogDetails(query);
    }

    public async getChangeLogDetail(req: any) {
        const query = await changeLogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ChangeLogDetail.getChangeLogDetail(query);
    }

    public deleteChangeLogDetail(req: any) {
        return db.ChangeLogDetail.deleteChangeLogDetail(req.params);
    }
}
