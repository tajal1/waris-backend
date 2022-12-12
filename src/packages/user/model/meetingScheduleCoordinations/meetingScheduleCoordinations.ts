const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class MeetingScheduleCoordinations {
    public createMeetingScheduleCoordination(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MeetingScheduleCoordination.createMeetingScheduleCoordination(data);
    }
    public async updateMeetingScheduleCoordination(req: any) {
        const model = await this.getMeetingScheduleCoordination(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingScheduleCoordination.updateMeetingScheduleCoordination(model, req.body);
    }
    public async patchMeetingScheduleCoordination(req: any) {
        const model = await this.getMeetingScheduleCoordination(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingScheduleCoordination.updateMeetingScheduleCoordination(model, req.body);
    }
    public async getMeetingScheduleCoordinations(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.MeetingScheduleCoordination.getMeetingScheduleCoordinations(query);
    }

    public async getMeetingScheduleCoordination(req: any) {
        const query = await userQueryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.MeetingScheduleCoordination.getMeetingScheduleCoordination(query);
    }

    public deleteMeetingScheduleCoordination(req: any) {
        return db.MeetingScheduleCoordination.deleteMeetingScheduleCoordination(req.params);
    }
}
