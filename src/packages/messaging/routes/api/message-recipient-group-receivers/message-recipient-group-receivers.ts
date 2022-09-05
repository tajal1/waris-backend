import { messageRecipientGroupReceivers } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const messageRecipientGroupReceiversRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/messageRecipientGroupReceiver/MessageRecipientGroupReceiversController');
messageRecipientGroupReceiversRouter.post(
    messageRecipientGroupReceivers.POST_MESSAGERECIPIENTGROUPRECEIVER,
    controller.createMessageRecipientGroupReceiver
);
messageRecipientGroupReceiversRouter.put(
    messageRecipientGroupReceivers.PUT_MESSAGERECIPIENTGROUPRECEIVER,
    controller.updateMessageRecipientGroupReceiver
);
messageRecipientGroupReceiversRouter.patch(
    messageRecipientGroupReceivers.PATCH_MESSAGERECIPIENTGROUPRECEIVER,
    controller.patchMessageRecipientGroupReceiver
);
messageRecipientGroupReceiversRouter.get(
    messageRecipientGroupReceivers.GET_MESSAGERECIPIENTGROUPRECEIVERS,
    controller.getMessageRecipientGroupReceivers
);
messageRecipientGroupReceiversRouter.get(
    messageRecipientGroupReceivers.GET_MESSAGERECIPIENTGROUPRECEIVER,
    controller.getMessageRecipientGroupReceiver
);
messageRecipientGroupReceiversRouter.delete(
    messageRecipientGroupReceivers.DELETE_MESSAGERECIPIENTGROUPRECEIVER,
    controller.deleteMessageRecipientGroupReceiver
);

export default messageRecipientGroupReceiversRouter;
