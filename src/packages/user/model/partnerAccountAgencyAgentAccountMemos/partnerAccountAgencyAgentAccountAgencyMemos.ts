const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class PartnerAccountAgencyAgentAccountAgencyMemos {
    public createPartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        const data = { ...req.body, ...req.params };
        return db.PartnerAccountAgencyAgentAccountAgencyMemo.createPartnerAccountAgencyAgentAccountAgencyMemo(data);
    }
    public async updatePartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        const model = await this.getPartnerAccountAgencyAgentAccountAgencyMemo(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgencyAgentAccountAgencyMemo.updatePartnerAccountAgencyAgentAccountAgencyMemo(
            model,
            req.body
        );
    }
    public async patchPartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        const model = await this.getPartnerAccountAgencyAgentAccountAgencyMemo(req);
        if (model === null) return Promise.resolve(null);
        return db.PartnerAccountAgencyAgentAccountAgencyMemo.updatePartnerAccountAgencyAgentAccountAgencyMemo(
            model,
            req.body
        );
    }
    public async getPartnerAccountAgencyAgentAccountAgencyMemos(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountAgencyAgentAccountAgencyMemo.getPartnerAccountAgencyAgentAccountAgencyMemos(query);
    }

    public async getPartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.PartnerAccountAgencyAgentAccountAgencyMemo.getPartnerAccountAgencyAgentAccountAgencyMemo(query);
    }

    public deletePartnerAccountAgencyAgentAccountAgencyMemo(req: any) {
        return db.PartnerAccountAgencyAgentAccountAgencyMemo.deletePartnerAccountAgencyAgentAccountAgencyMemo(
            req.params
        );
    }
}
