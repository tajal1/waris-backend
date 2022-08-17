import { agencyClientContacts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const agencyClientContactsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyClientContact/AgencyClientContactsController');
agencyClientContactsRouter.post(
    agencyClientContacts.POST_AGENCYCLIENTCONTACT,

    controller.createAgencyClientContact
);
agencyClientContactsRouter.put(
    agencyClientContacts.PUT_AGENCYCLIENTCONTACT,

    controller.updateAgencyClientContact
);
agencyClientContactsRouter.patch(
    agencyClientContacts.PATCH_AGENCYCLIENTCONTACT,

    controller.patchAgencyClientContact
);
agencyClientContactsRouter.get(agencyClientContacts.GET_AGENCYCLIENTCONTACTS, controller.getAgencyClientContacts);
agencyClientContactsRouter.get(agencyClientContacts.GET_AGENCYCLIENTCONTACT, controller.getAgencyClientContact);
agencyClientContactsRouter.delete(
    agencyClientContacts.DELETE_AGENCYCLIENTCONTACT,
    controller.deleteAgencyClientContact
);

export default agencyClientContactsRouter;
