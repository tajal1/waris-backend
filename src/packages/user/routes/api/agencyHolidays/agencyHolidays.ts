import { agencyHolidays } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyHolidaysRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyHoliday/AgencyHolidaysController');

agencyHolidaysRouter.get(agencyHolidays.GET_AGENCYHOLIDAY, controller.getAgencyHoliday);
agencyHolidaysRouter.put(agencyHolidays.PUT_AGENCYHOLIDAY, controller.updateAgencyHoliday);
agencyHolidaysRouter.post(agencyHolidays.POST_AGENCYHOLIDAY, controller.createAgencyHoliday);
agencyHolidaysRouter.patch(agencyHolidays.PATCH_AGENCYHOLIDAY, controller.patchAgencyHoliday);
agencyHolidaysRouter.delete(agencyHolidays.DELETE_AGENCYHOLIDAY, controller.deleteAgencyHoliday);
agencyHolidaysRouter.get(agencyHolidays.GET_AGENCYHOLIDAYS, controller.getAgencyHolidays);

export default agencyHolidaysRouter;
