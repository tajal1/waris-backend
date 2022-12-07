import { meetingScheduleCoordinations } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const meetingScheduleCoordinationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/meetingScheduleCoordination/MeetingScheduleCoordinationsController');
meetingScheduleCoordinationsRouter.post(
    meetingScheduleCoordinations.POST_MEETINGSCHEDULECOORDINATION,
    controller.createMeetingScheduleCoordination
);
meetingScheduleCoordinationsRouter.put(
    meetingScheduleCoordinations.PUT_MEETINGSCHEDULECOORDINATION,
    controller.updateMeetingScheduleCoordination
);
meetingScheduleCoordinationsRouter.patch(
    meetingScheduleCoordinations.PATCH_MEETINGSCHEDULECOORDINATION,
    controller.patchMeetingScheduleCoordination
);
meetingScheduleCoordinationsRouter.get(
    meetingScheduleCoordinations.GET_MEETINGSCHEDULECOORDINATIONS,
    controller.getMeetingScheduleCoordinations
);
meetingScheduleCoordinationsRouter.get(
    meetingScheduleCoordinations.GET_MEETINGSCHEDULECOORDINATION,
    controller.getMeetingScheduleCoordination
);
meetingScheduleCoordinationsRouter.delete(
    meetingScheduleCoordinations.DELETE_MEETINGSCHEDULECOORDINATION,
    controller.deleteMeetingScheduleCoordination
);

export default meetingScheduleCoordinationsRouter;
