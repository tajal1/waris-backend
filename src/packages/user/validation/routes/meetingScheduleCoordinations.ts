import { meetingScheduleCoordinations } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const meetingScheduleCoordinationsValidationRouter: IRouter = NodeServer.server().router();

import { postMeetingScheduleCoordinationValidator } from '../schemas/postMeetingScheduleCoordination';
import { putMeetingScheduleCoordinationValidator } from '../schemas/putMeetingScheduleCoordination';
import { patchMeetingScheduleCoordinationValidator } from '../schemas/patchMeetingScheduleCoordination';

meetingScheduleCoordinationsValidationRouter.post(
    meetingScheduleCoordinations.POST_MEETINGSCHEDULECOORDINATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postMeetingScheduleCoordinationValidator)
);
meetingScheduleCoordinationsValidationRouter.put(
    meetingScheduleCoordinations.PUT_MEETINGSCHEDULECOORDINATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putMeetingScheduleCoordinationValidator)
);
meetingScheduleCoordinationsValidationRouter.patch(
    meetingScheduleCoordinations.PATCH_MEETINGSCHEDULECOORDINATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchMeetingScheduleCoordinationValidator)
);

export default meetingScheduleCoordinationsValidationRouter;
