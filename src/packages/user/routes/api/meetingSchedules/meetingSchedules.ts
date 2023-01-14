import { meetingSchedules } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const meetingSchedulesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/meetingSchedule/MeetingSchedulesController');

meetingSchedulesRouter.get(meetingSchedules.GET_MEETINGSCHEDULE, controller.getMeetingSchedule);
meetingSchedulesRouter.put(meetingSchedules.PUT_MEETINGSCHEDULE, controller.updateMeetingSchedule);
meetingSchedulesRouter.post(meetingSchedules.POST_MEETINGSCHEDULE, controller.createMeetingSchedule);
meetingSchedulesRouter.patch(meetingSchedules.PATCH_MEETINGSCHEDULE, controller.patchMeetingSchedule);
meetingSchedulesRouter.delete(meetingSchedules.DELETE_MEETINGSCHEDULE, controller.deleteMeetingSchedule);
meetingSchedulesRouter.get(meetingSchedules.GET_MEETINGSCHEDULES, controller.getMeetingSchedules);

export default meetingSchedulesRouter;
