import { MeetingSchedules } from '../model/meetingSchedules';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getMeetingSchedule = (req: any, res: any) => {
    return new MeetingSchedules()
        .getMeetingSchedule(req)
        .then((meetingSchedules: any) => {
            if (meetingSchedules === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingSchedule reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingSchedule fetch succeeded.',
                    data: meetingSchedules
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingSchedule fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMeetingSchedule = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MeetingSchedule creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MeetingSchedules()
        .updateMeetingSchedule(req)
        .then((meetingSchedules: any) => {
            if (meetingSchedules === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingSchedule reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingSchedule update succeeded.',
                    data: meetingSchedules
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingSchedule update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createMeetingSchedule = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MeetingSchedule creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MeetingSchedules()
        .createMeetingSchedule(req)
        .then((meetingSchedules: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingSchedule creation succeeded.',
                data: meetingSchedules
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingSchedule creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMeetingSchedule = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MeetingSchedule creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MeetingSchedules()
        .patchMeetingSchedule(req)
        .then((meetingSchedules: any) => {
            if (meetingSchedules === null) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingSchedule reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingSchedule patch succeeded.',
                    data: meetingSchedules
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingSchedule patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMeetingSchedule = (req: any, res: any) => {
    return new MeetingSchedules()
        .deleteMeetingSchedule(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MeetingSchedule reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MeetingSchedule delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingSchedule delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMeetingSchedules = (req: any, res: any) => {
    return new MeetingSchedules()
        .getMeetingSchedules(req)
        .then((meetingSchedules: any) => {
            res.status(200).send({
                success: true,
                message: 'MeetingSchedules fetch succeeded.',
                data: meetingSchedules
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MeetingSchedules fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
