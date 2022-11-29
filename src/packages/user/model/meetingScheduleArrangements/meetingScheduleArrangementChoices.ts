const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class MeetingScheduleArrangementChoices {
    public createMeetingScheduleArrangementChoice(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MeetingScheduleArrangementChoice.createMeetingScheduleArrangementChoice(data);
    }
    public async updateMeetingScheduleArrangementChoice(req: any) {
        const model = await this.getMeetingScheduleArrangementChoice(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingScheduleArrangementChoice.updateMeetingScheduleArrangementChoice(model, req.body);
    }
    public async patchMeetingScheduleArrangementChoice(req: any) {
        const model = await this.getMeetingScheduleArrangementChoice(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingScheduleArrangementChoice.updateMeetingScheduleArrangementChoice(model, req.body);
    }
    public async getMeetingScheduleArrangementChoices(req: any) {
        const query = await queryParser.parse(req);
        return db.MeetingScheduleArrangementChoice.getMeetingScheduleArrangementChoices(query);
    }

    public async getMeetingScheduleArrangementChoice(req: any) {
        const query = await queryParser.parse(req);
        query.where = { ...query.where, ...req.params };
        return db.MeetingScheduleArrangementChoice.getMeetingScheduleArrangementChoice(query);
    }

    public deleteMeetingScheduleArrangementChoice(req: any) {
        return db.MeetingScheduleArrangementChoice.deleteMeetingScheduleArrangementChoice(req.params);
    }
}
