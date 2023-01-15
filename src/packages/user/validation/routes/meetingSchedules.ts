import { meetingSchedules } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const meetingSchedulesValidationRouter: IRouter = NodeServer.server().router();

import { postMeetingScheduleValidator } from '../schemas/postMeetingSchedule';
import { putMeetingScheduleValidator } from '../schemas/putMeetingSchedule';
import { patchMeetingScheduleValidator } from '../schemas/patchMeetingSchedule';

meetingSchedulesValidationRouter.post(meetingSchedules.POST_MEETINGSCHEDULE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postMeetingScheduleValidator)
);
meetingSchedulesValidationRouter.put(meetingSchedules.PUT_MEETINGSCHEDULE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putMeetingScheduleValidator)
);
meetingSchedulesValidationRouter.patch(meetingSchedules.PATCH_MEETINGSCHEDULE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchMeetingScheduleValidator)
);

export default meetingSchedulesValidationRouter;
