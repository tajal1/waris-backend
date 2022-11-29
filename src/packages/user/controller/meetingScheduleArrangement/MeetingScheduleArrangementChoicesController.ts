import { MeetingScheduleArrangementChoices } from '../../model/meetingScheduleArrangements/meetingScheduleArrangementChoices';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createMeetingScheduleArrangementChoice = (req: any, res: any) => {
    return new MeetingScheduleArrangementChoices()
        .createMeetingScheduleArrangementChoice(req)
        .then((meetingScheduleArrangementChoice: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingScheduleArrangementChoice creation succeeded.',
                data: meetingScheduleArrangementChoice
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangementChoice creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMeetingScheduleArrangementChoice = (req: any, res: any) => {
    return new MeetingScheduleArrangementChoices()
        .updateMeetingScheduleArrangementChoice(req)
        .then((meetingScheduleArrangementChoice: any) => {
            if (meetingScheduleArrangementChoice === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangementChoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangementChoice update succeeded.',
                    data: meetingScheduleArrangementChoice
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangementChoice update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMeetingScheduleArrangementChoice = (req: any, res: any) => {
    return new MeetingScheduleArrangementChoices()
        .patchMeetingScheduleArrangementChoice(req)
        .then((meetingScheduleArrangementChoice: any) => {
            if (meetingScheduleArrangementChoice === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangementChoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangementChoice patch succeeded.',
                    data: meetingScheduleArrangementChoice
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangementChoice patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMeetingScheduleArrangementChoices = (req: any, res: any) => {
    return new MeetingScheduleArrangementChoices()
        .getMeetingScheduleArrangementChoices(req)
        .then((meetingScheduleArrangementChoices: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingScheduleArrangementChoices fetch succeeded.',
                data: meetingScheduleArrangementChoices
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangementChoices fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getMeetingScheduleArrangementChoice = (req: any, res: any) => {
    return new MeetingScheduleArrangementChoices()
        .getMeetingScheduleArrangementChoice(req)
        .then((meetingScheduleArrangementChoice: any) => {
            if (meetingScheduleArrangementChoice === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangementChoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangementChoice fetch succeeded.',
                    data: meetingScheduleArrangementChoice
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangementChoice fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMeetingScheduleArrangementChoice = (req: any, res: any) => {
    return new MeetingScheduleArrangementChoices()
        .deleteMeetingScheduleArrangementChoice(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleArrangementChoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleArrangementChoice delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleArrangementChoice delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
