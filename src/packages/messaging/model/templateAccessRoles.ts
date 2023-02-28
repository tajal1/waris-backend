const db = require('../db/models');
const messagingQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class TemplateAccessRoles implements IResComm {
    async createTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAccessRole', Method.post, req, db.TemplateAccessRole);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.TemplateAccessRole.createModel(data);
        }
        return res;
    }

    async updateTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAccessRole', Method.put, req, db.TemplateAccessRole);
        if (!res) {
            const model = await this.getTemplateAccessRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.TemplateAccessRole.updateModel(model, req.body);
        }
        return res;
    }

    async patchTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAccessRole', Method.patch, req, db.TemplateAccessRole);
        if (!res) {
            const model = await this.getTemplateAccessRole(req);
            if (model === null) return Promise.resolve(null);
            res = await db.TemplateAccessRole.updateModel(model, req.body);
        }
        return res;
    }

    async getTemplateAccessRoles(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('TemplateAccessRole', Method.gets, query, db.TemplateAccessRole);
        if (!res) res = await db.TemplateAccessRole.getModelCollection(query);
        return res;
    }

    async getTemplateAccessRole(req: any) {
        const query = await messagingQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('TemplateAccessRole', Method.get, query, db.TemplateAccessRole);
        if (!res) res = await db.TemplateAccessRole.getModel(query);
        return res;
    }

    async deleteTemplateAccessRole(req: any) {
        let res: any = await Invoker.instance.invoke('TemplateAccessRole', Method.del, req, db.TemplateAccessRole);
        if (!res) res = await db.TemplateAccessRole.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await messagingQueryParser.parse(query);
        return isCollection
            ? db.TemplateAccessRole.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.TemplateAccessRole.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.TemplateAccessRole.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.TemplateAccessRole.getModelById(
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
                return db.TemplateAccessRole.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.TemplateAccessRole.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.TemplateAccessRole.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}
