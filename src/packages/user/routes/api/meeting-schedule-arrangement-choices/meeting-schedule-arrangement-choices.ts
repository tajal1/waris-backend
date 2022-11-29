import { meetingScheduleArrangementChoices } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const meetingScheduleArrangementChoicesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/meetingScheduleArrangement/MeetingScheduleArrangementChoicesController');
meetingScheduleArrangementChoicesRouter.post(
    meetingScheduleArrangementChoices.POST_MEETINGSCHEDULEARRANGEMENTCHOICE,
    controller.createMeetingScheduleArrangementChoice
);
meetingScheduleArrangementChoicesRouter.put(
    meetingScheduleArrangementChoices.PUT_MEETINGSCHEDULEARRANGEMENTCHOICE,
    controller.updateMeetingScheduleArrangementChoice
);
meetingScheduleArrangementChoicesRouter.patch(
    meetingScheduleArrangementChoices.PATCH_MEETINGSCHEDULEARRANGEMENTCHOICE,
    controller.patchMeetingScheduleArrangementChoice
);
meetingScheduleArrangementChoicesRouter.get(
    meetingScheduleArrangementChoices.GET_MEETINGSCHEDULEARRANGEMENTCHOICES,
    controller.getMeetingScheduleArrangementChoices
);
meetingScheduleArrangementChoicesRouter.get(
    meetingScheduleArrangementChoices.GET_MEETINGSCHEDULEARRANGEMENTCHOICE,
    controller.getMeetingScheduleArrangementChoice
);
meetingScheduleArrangementChoicesRouter.delete(
    meetingScheduleArrangementChoices.DELETE_MEETINGSCHEDULEARRANGEMENTCHOICE,
    controller.deleteMeetingScheduleArrangementChoice
);

export default meetingScheduleArrangementChoicesRouter;
