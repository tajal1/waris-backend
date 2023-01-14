import { messageRecipientGroups } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const messageRecipientGroupsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/messageRecipientGroup/MessageRecipientGroupsController');

messageRecipientGroupsRouter.get(messageRecipientGroups.GET_MESSAGERECIPIENTGROUP, controller.getMessageRecipientGroup);
messageRecipientGroupsRouter.put(
    messageRecipientGroups.PUT_MESSAGERECIPIENTGROUP,
    controller.updateMessageRecipientGroup
);
messageRecipientGroupsRouter.post(
    messageRecipientGroups.POST_MESSAGERECIPIENTGROUP,
    controller.createMessageRecipientGroup
);
messageRecipientGroupsRouter.patch(
    messageRecipientGroups.PATCH_MESSAGERECIPIENTGROUP,
    controller.patchMessageRecipientGroup
);
messageRecipientGroupsRouter.delete(
    messageRecipientGroups.DELETE_MESSAGERECIPIENTGROUP,
    controller.deleteMessageRecipientGroup
);
messageRecipientGroupsRouter.get(
    messageRecipientGroups.GET_MESSAGERECIPIENTGROUPS,
    controller.getMessageRecipientGroups
);

export default messageRecipientGroupsRouter;
