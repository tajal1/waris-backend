import { agentAccountAgencyCounselingTimesSlots } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyCounselingTimesSlotsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccountAgencyCounselingTimesSlot/AgentAccountAgencyCounselingTimesSlotsController');

agentAccountAgencyCounselingTimesSlotsRouter.get(
    agentAccountAgencyCounselingTimesSlots.GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.getAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.put(
    agentAccountAgencyCounselingTimesSlots.PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.updateAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.post(
    agentAccountAgencyCounselingTimesSlots.POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.createAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.patch(
    agentAccountAgencyCounselingTimesSlots.PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.patchAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.delete(
    agentAccountAgencyCounselingTimesSlots.DELETE_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.deleteAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.get(
    agentAccountAgencyCounselingTimesSlots.GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOTS,
    controller.getAgentAccountAgencyCounselingTimesSlots
);

export default agentAccountAgencyCounselingTimesSlotsRouter;
