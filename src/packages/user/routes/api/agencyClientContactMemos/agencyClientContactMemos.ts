import { agencyClientContactMemos } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientContactMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyClientContactMemo/AgencyClientContactMemosController');

agencyClientContactMemosRouter.get(
    agencyClientContactMemos.GET_AGENCYCLIENTCONTACTMEMO,
    controller.getAgencyClientContactMemo
);
agencyClientContactMemosRouter.put(
    agencyClientContactMemos.PUT_AGENCYCLIENTCONTACTMEMO,
    controller.updateAgencyClientContactMemo
);
agencyClientContactMemosRouter.post(
    agencyClientContactMemos.POST_AGENCYCLIENTCONTACTMEMO,
    controller.createAgencyClientContactMemo
);
agencyClientContactMemosRouter.patch(
    agencyClientContactMemos.PATCH_AGENCYCLIENTCONTACTMEMO,
    controller.patchAgencyClientContactMemo
);
agencyClientContactMemosRouter.delete(
    agencyClientContactMemos.DELETE_AGENCYCLIENTCONTACTMEMO,
    controller.deleteAgencyClientContactMemo
);
agencyClientContactMemosRouter.get(
    agencyClientContactMemos.GET_AGENCYCLIENTCONTACTMEMOS,
    controller.getAgencyClientContactMemos
);

export default agencyClientContactMemosRouter;
