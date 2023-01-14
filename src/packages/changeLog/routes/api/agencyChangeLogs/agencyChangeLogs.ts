import { agencyChangeLogs } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyChangeLogsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyChangeLog/AgencyChangeLogsController');

agencyChangeLogsRouter.get(agencyChangeLogs.GET_AGENCYCHANGELOG, controller.getAgencyChangeLog);
agencyChangeLogsRouter.put(agencyChangeLogs.PUT_AGENCYCHANGELOG, controller.updateAgencyChangeLog);
agencyChangeLogsRouter.post(agencyChangeLogs.POST_AGENCYCHANGELOG, controller.createAgencyChangeLog);
agencyChangeLogsRouter.patch(agencyChangeLogs.PATCH_AGENCYCHANGELOG, controller.patchAgencyChangeLog);
agencyChangeLogsRouter.delete(agencyChangeLogs.DELETE_AGENCYCHANGELOG, controller.deleteAgencyChangeLog);
agencyChangeLogsRouter.get(agencyChangeLogs.GET_AGENCYCHANGELOGS, controller.getAgencyChangeLogs);

export default agencyChangeLogsRouter;
