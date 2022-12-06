import { meetingSchedules } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const meetingSchedulesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/meetingSchedule/MeetingSchedulesController');
meetingSchedulesRouter.post(meetingSchedules.POST_MEETINGSCHEDULE, controller.createMeetingSchedule);
meetingSchedulesRouter.put(meetingSchedules.PUT_MEETINGSCHEDULE, controller.updateMeetingSchedule);
meetingSchedulesRouter.patch(meetingSchedules.PATCH_MEETINGSCHEDULE, controller.patchMeetingSchedule);
meetingSchedulesRouter.get(meetingSchedules.GET_MEETINGSCHEDULES, controller.getMeetingSchedules);
meetingSchedulesRouter.get(meetingSchedules.GET_MEETINGSCHEDULE, controller.getMeetingSchedule);
meetingSchedulesRouter.delete(meetingSchedules.DELETE_MEETINGSCHEDULE, controller.deleteMeetingSchedule);

export default meetingSchedulesRouter;
