import { agencyJobProgressStages } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobProgressStagesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobProgressStage/AgencyJobProgressStagesController');
agencyJobProgressStagesRouter.post(
    agencyJobProgressStages.POST_AGENCYJOBPROGRESSSTAGE,
    controller.createAgencyJobProgressStage
);
agencyJobProgressStagesRouter.put(
    agencyJobProgressStages.PUT_AGENCYJOBPROGRESSSTAGE,
    controller.updateAgencyJobProgressStage
);
agencyJobProgressStagesRouter.patch(
    agencyJobProgressStages.PATCH_AGENCYJOBPROGRESSSTAGE,
    controller.patchAgencyJobProgressStage
);
agencyJobProgressStagesRouter.get(
    agencyJobProgressStages.GET_AGENCYJOBPROGRESSSTAGES,
    controller.getAgencyJobProgressStages
);
agencyJobProgressStagesRouter.get(
    agencyJobProgressStages.GET_AGENCYJOBPROGRESSSTAGE,
    controller.getAgencyJobProgressStage
);
agencyJobProgressStagesRouter.delete(
    agencyJobProgressStages.DELETE_AGENCYJOBPROGRESSSTAGE,
    controller.deleteAgencyJobProgressStage
);

export default agencyJobProgressStagesRouter;
