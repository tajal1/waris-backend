const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class PartnerAccountAgencyCounselingMemos implements IResComm {
    async createPartnerAccountAgencyCounselingMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyCounselingMemo',
            Method.post,
            req,
            db.PartnerAccountAgencyCounselingMemo
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.PartnerAccountAgencyCounselingMemo.createModel(data);
        }
        return res;
    }

    async updatePartnerAccountAgencyCounselingMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyCounselingMemo',
            Method.put,
            req,
            db.PartnerAccountAgencyCounselingMemo
        );
        if (!res) {
            const model = await this.getPartnerAccountAgencyCounselingMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountAgencyCounselingMemo.updateModel(model, req.body);
        }
        return res;
    }

    async patchPartnerAccountAgencyCounselingMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyCounselingMemo',
            Method.patch,
            req,
            db.PartnerAccountAgencyCounselingMemo
        );
        if (!res) {
            const model = await this.getPartnerAccountAgencyCounselingMemo(req);
            if (model === null) return Promise.resolve(null);
            res = await db.PartnerAccountAgencyCounselingMemo.updateModel(model, req.body);
        }
        return res;
    }

    async getPartnerAccountAgencyCounselingMemos(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyCounselingMemo',
            Method.gets,
            query,
            db.PartnerAccountAgencyCounselingMemo
        );
        if (!res) res = await db.PartnerAccountAgencyCounselingMemo.getModelCollection(query);
        return res;
    }

    async getPartnerAccountAgencyCounselingMemo(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyCounselingMemo',
            Method.get,
            query,
            db.PartnerAccountAgencyCounselingMemo
        );
        if (!res) res = await db.PartnerAccountAgencyCounselingMemo.getModel(query);
        return res;
    }

    async deletePartnerAccountAgencyCounselingMemo(req: any) {
        let res: any = await Invoker.instance.invoke(
            'PartnerAccountAgencyCounselingMemo',
            Method.del,
            req,
            db.PartnerAccountAgencyCounselingMemo
        );
        if (!res) res = await db.PartnerAccountAgencyCounselingMemo.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.PartnerAccountAgencyCounselingMemo.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.PartnerAccountAgencyCounselingMemo.getModelById(
                  query?.params?.id,
                  'include' in query ? query.include : null
              )
            : db.PartnerAccountAgencyCounselingMemo.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.PartnerAccountAgencyCounselingMemo.getModelById(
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
                return db.PartnerAccountAgencyCounselingMemo.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.PartnerAccountAgencyCounselingMemo.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.PartnerAccountAgencyCounselingMemo.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}
