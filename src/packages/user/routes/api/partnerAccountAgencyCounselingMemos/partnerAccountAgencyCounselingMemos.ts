import { partnerAccountAgencyCounselingMemos } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgencyCounselingMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountAgencyCounselingMemo/PartnerAccountAgencyCounselingMemosController');

partnerAccountAgencyCounselingMemosRouter.get(
    partnerAccountAgencyCounselingMemos.GET_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    controller.getPartnerAccountAgencyCounselingMemo
);
partnerAccountAgencyCounselingMemosRouter.put(
    partnerAccountAgencyCounselingMemos.PUT_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    controller.updatePartnerAccountAgencyCounselingMemo
);
partnerAccountAgencyCounselingMemosRouter.post(
    partnerAccountAgencyCounselingMemos.POST_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    controller.createPartnerAccountAgencyCounselingMemo
);
partnerAccountAgencyCounselingMemosRouter.patch(
    partnerAccountAgencyCounselingMemos.PATCH_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    controller.patchPartnerAccountAgencyCounselingMemo
);
partnerAccountAgencyCounselingMemosRouter.delete(
    partnerAccountAgencyCounselingMemos.DELETE_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    controller.deletePartnerAccountAgencyCounselingMemo
);
partnerAccountAgencyCounselingMemosRouter.get(
    partnerAccountAgencyCounselingMemos.GET_PARTNERACCOUNTAGENCYCOUNSELINGMEMOS,
    controller.getPartnerAccountAgencyCounselingMemos
);

export default partnerAccountAgencyCounselingMemosRouter;
