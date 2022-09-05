import { agencyJobActionSettingGroups } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingGroupsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobActionSettingGroup/AgencyJobActionSettingGroupsController');
agencyJobActionSettingGroupsRouter.post(
    agencyJobActionSettingGroups.POST_AGENCYJOBACTIONSETTINGGROUP,
    controller.createAgencyJobActionSettingGroup
);
agencyJobActionSettingGroupsRouter.put(
    agencyJobActionSettingGroups.PUT_AGENCYJOBACTIONSETTINGGROUP,
    controller.updateAgencyJobActionSettingGroup
);
agencyJobActionSettingGroupsRouter.patch(
    agencyJobActionSettingGroups.PATCH_AGENCYJOBACTIONSETTINGGROUP,
    controller.patchAgencyJobActionSettingGroup
);
agencyJobActionSettingGroupsRouter.get(
    agencyJobActionSettingGroups.GET_AGENCYJOBACTIONSETTINGGROUPS,
    controller.getAgencyJobActionSettingGroups
);
agencyJobActionSettingGroupsRouter.get(
    agencyJobActionSettingGroups.GET_AGENCYJOBACTIONSETTINGGROUP,
    controller.getAgencyJobActionSettingGroup
);
agencyJobActionSettingGroupsRouter.delete(
    agencyJobActionSettingGroups.DELETE_AGENCYJOBACTIONSETTINGGROUP,
    controller.deleteAgencyJobActionSettingGroup
);

export default agencyJobActionSettingGroupsRouter;
