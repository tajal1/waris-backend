import { MeetingScheduleCoordinations } from '../model/meetingScheduleCoordinations';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getMeetingScheduleCoordination = (req: any, res: any) => {
    return new MeetingScheduleCoordinations()
        .getMeetingScheduleCoordination(req)
        .then((meetingScheduleCoordinations: any) => {
            if (meetingScheduleCoordinations === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleCoordination reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleCoordination fetch succeeded.',
                    data: meetingScheduleCoordinations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleCoordination fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMeetingScheduleCoordination = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MeetingScheduleCoordination creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MeetingScheduleCoordinations()
        .updateMeetingScheduleCoordination(req)
        .then((meetingScheduleCoordinations: any) => {
            if (meetingScheduleCoordinations === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleCoordination reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleCoordination update succeeded.',
                    data: meetingScheduleCoordinations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleCoordination update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createMeetingScheduleCoordination = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MeetingScheduleCoordination creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MeetingScheduleCoordinations()
        .createMeetingScheduleCoordination(req)
        .then((meetingScheduleCoordinations: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingScheduleCoordination creation succeeded.',
                data: meetingScheduleCoordinations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleCoordination creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMeetingScheduleCoordination = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MeetingScheduleCoordination creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MeetingScheduleCoordinations()
        .patchMeetingScheduleCoordination(req)
        .then((meetingScheduleCoordinations: any) => {
            if (meetingScheduleCoordinations === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleCoordination reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleCoordination patch succeeded.',
                    data: meetingScheduleCoordinations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleCoordination patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMeetingScheduleCoordination = (req: any, res: any) => {
    return new MeetingScheduleCoordinations()
        .deleteMeetingScheduleCoordination(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingScheduleCoordination reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingScheduleCoordination delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleCoordination delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMeetingScheduleCoordinations = (req: any, res: any) => {
    return new MeetingScheduleCoordinations()
        .getMeetingScheduleCoordinations(req)
        .then((meetingScheduleCoordinations: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingScheduleCoordinations fetch succeeded.',
                data: meetingScheduleCoordinations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingScheduleCoordinations fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
