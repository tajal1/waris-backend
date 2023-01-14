const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export class AgentAccountAgencyCounselingTimesSlots implements IResComm {
    async createAgentAccountAgencyCounselingTimesSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimesSlot',
            Method.post,
            req,
            db.AgentAccountAgencyCounselingTimesSlot
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountAgencyCounselingTimesSlot.createModel(data);
        }
        return res;
    }

    async updateAgentAccountAgencyCounselingTimesSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimesSlot',
            Method.put,
            req,
            db.AgentAccountAgencyCounselingTimesSlot
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyCounselingTimesSlot(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyCounselingTimesSlot.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountAgencyCounselingTimesSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimesSlot',
            Method.patch,
            req,
            db.AgentAccountAgencyCounselingTimesSlot
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyCounselingTimesSlot(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyCounselingTimesSlot.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountAgencyCounselingTimesSlots(req: any) {
        const query = await userQueryParser.parse(req);
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimesSlot',
            Method.gets,
            query,
            db.AgentAccountAgencyCounselingTimesSlot
        );
        if (!res) res = await db.AgentAccountAgencyCounselingTimesSlot.getModelCollection(query);
        return res;
    }

    async getAgentAccountAgencyCounselingTimesSlot(req: any) {
        const query = await userQueryParser.parse(req);
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimesSlot',
            Method.get,
            query,
            db.AgentAccountAgencyCounselingTimesSlot
        );
        if (!res)
            res = await db.AgentAccountAgencyCounselingTimesSlot.getModelById(
                req?.params?.id,
                'include' in query ? query.include : null
            );
        return res;
    }
    async deleteAgentAccountAgencyCounselingTimesSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimesSlot',
            Method.del,
            req,
            db.AgentAccountAgencyCounselingTimesSlot
        );
        if (!res) res = await db.AgentAccountAgencyCounselingTimesSlot.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    get(query: any, isCollection: boolean = false) {
        return isCollection
            ? db.AgentAccountAgencyCounselingTimesSlot.getModelCollection(query)
            : db.AgentAccountAgencyCounselingTimesSlot.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              );
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountAgencyCounselingTimesSlot.getModelById(
            query?.params?.id,
            'include' in query ? query.include : null
        );
        return validationLogic(res);
    }

    transact<T>(method: string, query: any, transaction: T, data?: any): any {
        enum AllowedMethods {
            post = 'POST',
            put = 'PUT',
            patch = 'PATCH',
            delete = 'DELETE'
        }

        switch (method) {
            case AllowedMethods.post:
                return db.AgentAccountAgencyCounselingTimesSlot.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountAgencyCounselingTimesSlot.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountAgencyCounselingTimesSlot.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}
