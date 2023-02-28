const db = require('../db/models');
const userQueryParser = require('../queryParser/queryParser');
import { IResComm } from 'lib-irc';
import { Invoker, Method } from 'lib-logic-injection-interface';

export default class MeetingScheduleCoordinations implements IResComm {
    async createMeetingScheduleCoordination(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MeetingScheduleCoordination',
            Method.post,
            req,
            db.MeetingScheduleCoordination
        );
        if (!res) {
            const data = { ...req.body, ...req.params };
            res = await db.MeetingScheduleCoordination.createModel(data);
        }
        return res;
    }

    async updateMeetingScheduleCoordination(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MeetingScheduleCoordination',
            Method.put,
            req,
            db.MeetingScheduleCoordination
        );
        if (!res) {
            const model = await this.getMeetingScheduleCoordination(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MeetingScheduleCoordination.updateModel(model, req.body);
        }
        return res;
    }

    async patchMeetingScheduleCoordination(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MeetingScheduleCoordination',
            Method.patch,
            req,
            db.MeetingScheduleCoordination
        );
        if (!res) {
            const model = await this.getMeetingScheduleCoordination(req);
            if (model === null) return Promise.resolve(null);
            res = await db.MeetingScheduleCoordination.updateModel(model, req.body);
        }
        return res;
    }

    async getMeetingScheduleCoordinations(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'MeetingScheduleCoordination',
            Method.gets,
            query,
            db.MeetingScheduleCoordination
        );
        if (!res) res = await db.MeetingScheduleCoordination.getModelCollection(query);
        return res;
    }

    async getMeetingScheduleCoordination(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        let res: any = await Invoker.instance.invoke(
            'MeetingScheduleCoordination',
            Method.get,
            query,
            db.MeetingScheduleCoordination
        );
        if (!res) res = await db.MeetingScheduleCoordination.getModel(query);
        return res;
    }

    async deleteMeetingScheduleCoordination(req: any) {
        let res: any = await Invoker.instance.invoke(
            'MeetingScheduleCoordination',
            Method.del,
            req,
            db.MeetingScheduleCoordination
        );
        if (!res) res = await db.MeetingScheduleCoordination.deleteModel(req.params);
        return res;
    }

    /************************************************************************************************/
    async get(query: any, isCollection: boolean = false) {
        query = await userQueryParser.parse(query);
        return isCollection
            ? db.MeetingScheduleCoordination.getModelCollection(query)
            : query?.params?.hasOwnProperty('id')
            ? db.MeetingScheduleCoordination.getModelById(query?.params?.id, 'include' in query ? query.include : null)
            : db.MeetingScheduleCoordination.getModel(query);
    }

    async validate(query: any, validationLogic: (data: any) => boolean): Promise<boolean> {
        const res = await db.MeetingScheduleCoordination.getModelById(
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
                return db.MeetingScheduleCoordination.createModel(query, transaction);
            case AllowedMethods.put:
            case AllowedMethods.patch:
                return db.MeetingScheduleCoordination.updateModel(data, query, transaction);
            case AllowedMethods.delete:
                return db.MeetingScheduleCoordination.deleteModel(query, transaction);
        }
    }
    /************************************************************************************************/
}
