const db = require('../../db/models');
const changeLogQueryParser = require('../../queryParser/queryParser');
export class ChangeLogAttributes {
    public createChangeLogAttribute(req: any) {
        const data = { ...req.body, ...req.params };
        return db.ChangeLogAttribute.createChangeLogAttribute(data);
    }
    public async updateChangeLogAttribute(req: any) {
        const model = await this.getChangeLogAttribute(req);
        if (model === null) return Promise.resolve(null);
        return db.ChangeLogAttribute.updateChangeLogAttribute(model, req.body);
    }
    public async patchChangeLogAttribute(req: any) {
        const model = await this.getChangeLogAttribute(req);
        if (model === null) return Promise.resolve(null);
        return db.ChangeLogAttribute.updateChangeLogAttribute(model, req.body);
    }
    public async getChangeLogAttributes(req: any) {
        const query = await changeLogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ChangeLogAttribute.getChangeLogAttributes(query);
    }

    public async getChangeLogAttribute(req: any) {
        const query = await changeLogQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.ChangeLogAttribute.getChangeLogAttribute(query);
    }

    public deleteChangeLogAttribute(req: any) {
        return db.ChangeLogAttribute.deleteChangeLogAttribute(req.params);
    }
}
