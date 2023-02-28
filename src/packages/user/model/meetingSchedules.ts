const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class MeetingSchedules implements IResComm {
    async createMeetingSchedule(req: any) {
        let res: any = await Invoker.instance.invoke('MeetingSchedule', Method.post, req, db.MeetingSchedule);
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.MeetingSchedule.createModel(data);
        }
        return res;
    }

    async updateMeetingSchedule(req: any) {
        let res: any = await Invoker.instance.invoke('MeetingSchedule', Method.put, req, db.MeetingSchedule);
        if (!res) {
            const model = await this.getMeetingSchedule(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MeetingSchedule.updateModel(model, req.body);
        }
        return res;
    }

    async patchMeetingSchedule(req: any) {
        let res: any = await Invoker.instance.invoke('MeetingSchedule', Method.patch, req, db.MeetingSchedule);
        if (!res) {
            const model = await this.getMeetingSchedule(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MeetingSchedule.updateModel(model, req.body);
        }
        return res;
    }

    async getMeetingSchedules(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('MeetingSchedule', Method.gets, query, db.MeetingSchedule);
        if (!res) res = await db.MeetingSchedule.getModelCollection(query);
        return res;
    }

    async getMeetingSchedule(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke('MeetingSchedule', Method.get, query, db.MeetingSchedule);
        if (!res)
            res = await db.MeetingSchedule.getModelById(req?.params?.id, 'include' in query ? query.include : null);
        return res;
    }

    async deleteMeetingSchedule(req: any) {
        let res: any = await Invoker.instance.invoke('MeetingSchedule', Method.del, req, db.MeetingSchedule);
        if (!res) res = await db.MeetingSchedule.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.MeetingSchedule.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.MeetingSchedule.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.MeetingSchedule.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.MeetingSchedule.getModelById(query?.params?.id, 'include' in query ? query.include : null);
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
                return db.MeetingSchedule.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.MeetingSchedule.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.MeetingSchedule.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}
