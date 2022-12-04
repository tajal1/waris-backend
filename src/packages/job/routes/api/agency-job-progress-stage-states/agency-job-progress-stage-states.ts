import { agencyJobProgressStageStates } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobProgressStageStatesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobProgressStageState/AgencyJobProgressStageStatesController');
agencyJobProgressStageStatesRouter.post(
    agencyJobProgressStageStates.POST_AGENCYJOBPROGRESSSTAGESTATE,
    controller.createAgencyJobProgressStageState
);
agencyJobProgressStageStatesRouter.put(
    agencyJobProgressStageStates.PUT_AGENCYJOBPROGRESSSTAGESTATE,
    controller.updateAgencyJobProgressStageState
);
agencyJobProgressStageStatesRouter.patch(
    agencyJobProgressStageStates.PATCH_AGENCYJOBPROGRESSSTAGESTATE,
    controller.patchAgencyJobProgressStageState
);
agencyJobProgressStageStatesRouter.get(
    agencyJobProgressStageStates.GET_AGENCYJOBPROGRESSSTAGESTATES,
    controller.getAgencyJobProgressStageStates
);
agencyJobProgressStageStatesRouter.get(
    agencyJobProgressStageStates.GET_AGENCYJOBPROGRESSSTAGESTATE,
    controller.getAgencyJobProgressStageState
);
agencyJobProgressStageStatesRouter.delete(
    agencyJobProgressStageStates.DELETE_AGENCYJOBPROGRESSSTAGESTATE,
    controller.deleteAgencyJobProgressStageState
);

export default agencyJobProgressStageStatesRouter;
