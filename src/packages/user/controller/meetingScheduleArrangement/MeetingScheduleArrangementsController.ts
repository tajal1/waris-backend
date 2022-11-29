import { MeetingScheduleArrangements } from '../../model/meetingScheduleArrangements/meetingScheduleArrangements';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createMeetingScheduleArrangement = (req: any, res: any) => {
    return new MeetingScheduleArrangements()
        .createMeetingScheduleArrangement(req)
        .then((meetingScheduleArrangement: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingScheduleArrangement creation succeeded.',
                data: meetingScheduleArrangement
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangement creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMeetingScheduleArrangement = (req: any, res: any) => {
    return new MeetingScheduleArrangements()
        .updateMeetingScheduleArrangement(req)
        .then((meetingScheduleArrangement: any) => {
            if (meetingScheduleArrangement === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangement reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangement update succeeded.',
                    data: meetingScheduleArrangement
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangement update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMeetingScheduleArrangement = (req: any, res: any) => {
    return new MeetingScheduleArrangements()
        .patchMeetingScheduleArrangement(req)
        .then((meetingScheduleArrangement: any) => {
            if (meetingScheduleArrangement === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangement reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangement patch succeeded.',
                    data: meetingScheduleArrangement
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangement patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMeetingScheduleArrangements = (req: any, res: any) => {
    return new MeetingScheduleArrangements()
        .getMeetingScheduleArrangements(req)
        .then((meetingScheduleArrangements: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingScheduleArrangements fetch succeeded.',
                data: meetingScheduleArrangements
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangements fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getMeetingScheduleArrangement = (req: any, res: any) => {
    return new MeetingScheduleArrangements()
        .getMeetingScheduleArrangement(req)
        .then((meetingScheduleArrangement: any) => {
            if (meetingScheduleArrangement === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangement reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangement fetch succeeded.',
                    data: meetingScheduleArrangement
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangement fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMeetingScheduleArrangement = (req: any, res: any) => {
    return new MeetingScheduleArrangements()
        .deleteMeetingScheduleArrangement(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangement reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangement delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangement delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
