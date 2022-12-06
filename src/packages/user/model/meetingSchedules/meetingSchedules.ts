const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');
export class MeetingSchedules {
    public createMeetingSchedule(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MeetingSchedule.createMeetingSchedule(data);
    }
    public async updateMeetingSchedule(req: any) {
        const model = await this.getMeetingSchedule(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingSchedule.updateMeetingSchedule(model, req.body);
    }
    public async patchMeetingSchedule(req: any) {
        const model = await this.getMeetingSchedule(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingSchedule.updateMeetingSchedule(model, req.body);
    }
    public async getMeetingSchedules(req: any) {
        const query = await userQueryParser.parse(req);
        return db.MeetingSchedule.getMeetingSchedules(query);
    }

    public async getMeetingSchedule(req: any) {
        const query = await userQueryParser.parse(req);
        return db.MeetingSchedule.getMeetingScheduleById(req?.params?.id, 'include' in query ? query.include : null);
    }

    public deleteMeetingSchedule(req: any) {
        return db.MeetingSchedule.deleteMeetingSchedule(req.params);
    }
}
