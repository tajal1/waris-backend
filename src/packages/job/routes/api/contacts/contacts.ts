import { contacts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const contactsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/contact/ContactsController');
contactsRouter.post(contacts.POST_CONTACT, controller.createContact);
contactsRouter.put(contacts.PUT_CONTACT, controller.updateContact);
contactsRouter.patch(contacts.PATCH_CONTACT, controller.patchContact);
contactsRouter.get(contacts.GET_CONTACTS, controller.getContacts);
contactsRouter.get(contacts.GET_CONTACT, controller.getContact);
contactsRouter.delete(contacts.DELETE_CONTACT, controller.deleteContact);

export default contactsRouter;
