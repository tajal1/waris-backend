import { partnerAccountResumes } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountResumesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountResume/PartnerAccountResumesController');

partnerAccountResumesRouter.get(partnerAccountResumes.GET_PARTNERACCOUNTRESUME, controller.getPartnerAccountResume);
partnerAccountResumesRouter.put(partnerAccountResumes.PUT_PARTNERACCOUNTRESUME, controller.updatePartnerAccountResume);
partnerAccountResumesRouter.post(
    partnerAccountResumes.POST_PARTNERACCOUNTRESUME,
    controller.createPartnerAccountResume
);
partnerAccountResumesRouter.patch(
    partnerAccountResumes.PATCH_PARTNERACCOUNTRESUME,
    controller.patchPartnerAccountResume
);
partnerAccountResumesRouter.delete(
    partnerAccountResumes.DELETE_PARTNERACCOUNTRESUME,
    controller.deletePartnerAccountResume
);
partnerAccountResumesRouter.get(partnerAccountResumes.GET_PARTNERACCOUNTRESUMES, controller.getPartnerAccountResumes);

export default partnerAccountResumesRouter;
