import { agencyJobProgressStages } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobProgressStagesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobProgressStage/AgencyJobProgressStagesController');

agencyJobProgressStagesRouter.get(
    agencyJobProgressStages.GET_AGENCYJOBPROGRESSSTAGE,
    controller.getAgencyJobProgressStage
);
agencyJobProgressStagesRouter.put(
    agencyJobProgressStages.PUT_AGENCYJOBPROGRESSSTAGE,
    controller.updateAgencyJobProgressStage
);
agencyJobProgressStagesRouter.post(
    agencyJobProgressStages.POST_AGENCYJOBPROGRESSSTAGE,
    controller.createAgencyJobProgressStage
);
agencyJobProgressStagesRouter.patch(
    agencyJobProgressStages.PATCH_AGENCYJOBPROGRESSSTAGE,
    controller.patchAgencyJobProgressStage
);
agencyJobProgressStagesRouter.delete(
    agencyJobProgressStages.DELETE_AGENCYJOBPROGRESSSTAGE,
    controller.deleteAgencyJobProgressStage
);
agencyJobProgressStagesRouter.get(
    agencyJobProgressStages.GET_AGENCYJOBPROGRESSSTAGES,
    controller.getAgencyJobProgressStages
);

export default agencyJobProgressStagesRouter;
