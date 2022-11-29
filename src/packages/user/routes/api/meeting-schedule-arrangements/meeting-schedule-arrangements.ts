import { meetingScheduleArrangements } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const meetingScheduleArrangementsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/meetingScheduleArrangement/MeetingScheduleArrangementsController');
meetingScheduleArrangementsRouter.post(
    meetingScheduleArrangements.POST_MEETINGSCHEDULEARRANGEMENT,
    controller.createMeetingScheduleArrangement
);
meetingScheduleArrangementsRouter.put(
    meetingScheduleArrangements.PUT_MEETINGSCHEDULEARRANGEMENT,
    controller.updateMeetingScheduleArrangement
);
meetingScheduleArrangementsRouter.patch(
    meetingScheduleArrangements.PATCH_MEETINGSCHEDULEARRANGEMENT,
    controller.patchMeetingScheduleArrangement
);
meetingScheduleArrangementsRouter.get(
    meetingScheduleArrangements.GET_MEETINGSCHEDULEARRANGEMENTS,
    controller.getMeetingScheduleArrangements
);
meetingScheduleArrangementsRouter.get(
    meetingScheduleArrangements.GET_MEETINGSCHEDULEARRANGEMENT,
    controller.getMeetingScheduleArrangement
);
meetingScheduleArrangementsRouter.delete(
    meetingScheduleArrangements.DELETE_MEETINGSCHEDULEARRANGEMENT,
    controller.deleteMeetingScheduleArrangement
);

export default meetingScheduleArrangementsRouter;
