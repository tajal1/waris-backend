const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');
export class MeetingScheduleArrangements {
    public createMeetingScheduleArrangement(req: any) {
        const data = { ...req.body, ...req.params };
        return db.MeetingScheduleArrangement.createMeetingScheduleArrangement(data);
    }
    public async updateMeetingScheduleArrangement(req: any) {
        const model = await this.getMeetingScheduleArrangement(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingScheduleArrangement.updateMeetingScheduleArrangement(model, req.body);
    }
    public async patchMeetingScheduleArrangement(req: any) {
        const model = await this.getMeetingScheduleArrangement(req);
        if (model === null) return Promise.resolve(null);
        return db.MeetingScheduleArrangement.updateMeetingScheduleArrangement(model, req.body);
    }
    public async getMeetingScheduleArrangements(req: any) {
        const query = await queryParser.parse(req);
        return db.MeetingScheduleArrangement.getMeetingScheduleArrangements(query);
    }

    public async getMeetingScheduleArrangement(req: any) {
        const query = await queryParser.parse(req);
        return db.MeetingScheduleArrangement.getMeetingScheduleArrangementById(
            req?.params?.id,
            'include' in query ? query.include : null
        );
    }

    public deleteMeetingScheduleArrangement(req: any) {
        return db.MeetingScheduleArrangement.deleteMeetingScheduleArrangement(req.params);
    }
}
