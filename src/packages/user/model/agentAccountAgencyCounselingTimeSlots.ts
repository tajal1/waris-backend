const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class AgentAccountAgencyCounselingTimeSlots implements IResComm {
    async createAgentAccountAgencyCounselingTimeSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimeSlot',
            Method.post,
            req,
            db.AgentAccountAgencyCounselingTimeSlot
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.AgentAccountAgencyCounselingTimeSlot.createModel(data);
        }
        return res;
    }

    async updateAgentAccountAgencyCounselingTimeSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimeSlot',
            Method.put,
            req,
            db.AgentAccountAgencyCounselingTimeSlot
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyCounselingTimeSlot(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyCounselingTimeSlot.updateModel(model, req.body);
        }
        return res;
    }

    async patchAgentAccountAgencyCounselingTimeSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimeSlot',
            Method.patch,
            req,
            db.AgentAccountAgencyCounselingTimeSlot
        );
        if (!res) {
            const model = await this.getAgentAccountAgencyCounselingTimeSlot(req);
            if (model === null) return Promise.resolve(null);
            res = await db.AgentAccountAgencyCounselingTimeSlot.updateModel(model, req.body);
        }
        return res;
    }

    async getAgentAccountAgencyCounselingTimeSlots(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimeSlot',
            Method.gets,
            query,
            db.AgentAccountAgencyCounselingTimeSlot
        );
        if (!res) res = await db.AgentAccountAgencyCounselingTimeSlot.getModelCollection(query);
        return res;
    }

    async getAgentAccountAgencyCounselingTimeSlot(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimeSlot',
            Method.get,
            query,
            db.AgentAccountAgencyCounselingTimeSlot
        );
        if (!res) res = await db.AgentAccountAgencyCounselingTimeSlot.getModel(query);
        return res;
    }

    async deleteAgentAccountAgencyCounselingTimeSlot(req: any) {
        let res: any = await Invoker.instance.invoke(
            'AgentAccountAgencyCounselingTimeSlot',
            Method.del,
            req,
            db.AgentAccountAgencyCounselingTimeSlot
        );
        if (!res) res = await db.AgentAccountAgencyCounselingTimeSlot.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.AgentAccountAgencyCounselingTimeSlot.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.AgentAccountAgencyCounselingTimeSlot.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              )
            : db.AgentAccountAgencyCounselingTimeSlot.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.AgentAccountAgencyCounselingTimeSlot.getModelById(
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
                return db.AgentAccountAgencyCounselingTimeSlot.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.AgentAccountAgencyCounselingTimeSlot.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.AgentAccountAgencyCounselingTimeSlot.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}
