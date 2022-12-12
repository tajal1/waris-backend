const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class AgentAccountAgencyCounselingTimesSlots {
    public createAgentAccountAgencyCounselingTimesSlot(req: any) {
        const data = { ...req.body, ...req.params };
        return db.AgentAccountAgencyCounselingTimesSlot.createAgentAccountAgencyCounselingTimesSlot(data);
    }
    public async updateAgentAccountAgencyCounselingTimesSlot(req: any) {
        const model = await this.getAgentAccountAgencyCounselingTimesSlot(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgencyCounselingTimesSlot.updateAgentAccountAgencyCounselingTimesSlot(model, req.body);
    }
    public async patchAgentAccountAgencyCounselingTimesSlot(req: any) {
        const model = await this.getAgentAccountAgencyCounselingTimesSlot(req);
        if (model === null) return Promise.resolve(null);
        return db.AgentAccountAgencyCounselingTimesSlot.updateAgentAccountAgencyCounselingTimesSlot(model, req.body);
    }
    public async getAgentAccountAgencyCounselingTimesSlots(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountAgencyCounselingTimesSlot.getAgentAccountAgencyCounselingTimesSlots(query);
    }

    public async getAgentAccountAgencyCounselingTimesSlot(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.AgentAccountAgencyCounselingTimesSlot.getAgentAccountAgencyCounselingTimesSlot(query);
    }

    public deleteAgentAccountAgencyCounselingTimesSlot(req: any) {
        return db.AgentAccountAgencyCounselingTimesSlot.deleteAgentAccountAgencyCounselingTimesSlot(req.params);
    }
}
