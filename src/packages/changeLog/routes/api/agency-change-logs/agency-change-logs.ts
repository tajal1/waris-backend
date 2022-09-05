import { agencyChangeLogs } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyChangeLogsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyChangeLog/AgencyChangeLogsController');
agencyChangeLogsRouter.post(agencyChangeLogs.POST_AGENCYCHANGELOG, controller.createAgencyChangeLog);
agencyChangeLogsRouter.put(agencyChangeLogs.PUT_AGENCYCHANGELOG, controller.updateAgencyChangeLog);
agencyChangeLogsRouter.patch(agencyChangeLogs.PATCH_AGENCYCHANGELOG, controller.patchAgencyChangeLog);
agencyChangeLogsRouter.get(agencyChangeLogs.GET_AGENCYCHANGELOGS, controller.getAgencyChangeLogs);
agencyChangeLogsRouter.get(agencyChangeLogs.GET_AGENCYCHANGELOG, controller.getAgencyChangeLog);
agencyChangeLogsRouter.delete(agencyChangeLogs.DELETE_AGENCYCHANGELOG, controller.deleteAgencyChangeLog);

export default agencyChangeLogsRouter;
