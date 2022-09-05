import { partnerAccountResumes } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountResumesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountResume/PartnerAccountResumesController');
partnerAccountResumesRouter.post(
    partnerAccountResumes.POST_PARTNERACCOUNTRESUME,
    controller.createPartnerAccountResume
);
partnerAccountResumesRouter.put(partnerAccountResumes.PUT_PARTNERACCOUNTRESUME, controller.updatePartnerAccountResume);
partnerAccountResumesRouter.patch(
    partnerAccountResumes.PATCH_PARTNERACCOUNTRESUME,
    controller.patchPartnerAccountResume
);
partnerAccountResumesRouter.get(partnerAccountResumes.GET_PARTNERACCOUNTRESUMES, controller.getPartnerAccountResumes);
partnerAccountResumesRouter.get(partnerAccountResumes.GET_PARTNERACCOUNTRESUME, controller.getPartnerAccountResume);
partnerAccountResumesRouter.delete(
    partnerAccountResumes.DELETE_PARTNERACCOUNTRESUME,
    controller.deletePartnerAccountResume
);

export default partnerAccountResumesRouter;
