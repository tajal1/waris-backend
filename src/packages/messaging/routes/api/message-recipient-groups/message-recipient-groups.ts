import { messageRecipientGroups } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const messageRecipientGroupsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/messageRecipientGroup/MessageRecipientGroupsController');
messageRecipientGroupsRouter.post(
    messageRecipientGroups.POST_MESSAGERECIPIENTGROUP,
    controller.createMessageRecipientGroup
);
messageRecipientGroupsRouter.put(
    messageRecipientGroups.PUT_MESSAGERECIPIENTGROUP,
    controller.updateMessageRecipientGroup
);
messageRecipientGroupsRouter.patch(
    messageRecipientGroups.PATCH_MESSAGERECIPIENTGROUP,
    controller.patchMessageRecipientGroup
);
messageRecipientGroupsRouter.get(
    messageRecipientGroups.GET_MESSAGERECIPIENTGROUPS,
    controller.getMessageRecipientGroups
);
messageRecipientGroupsRouter.get(messageRecipientGroups.GET_MESSAGERECIPIENTGROUP, controller.getMessageRecipientGroup);
messageRecipientGroupsRouter.delete(
    messageRecipientGroups.DELETE_MESSAGERECIPIENTGROUP,
    controller.deleteMessageRecipientGroup
);

export default messageRecipientGroupsRouter;
