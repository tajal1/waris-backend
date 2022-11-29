import { agentAccountAgencyCounselingTimesSlots } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyCounselingTimesSlotsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccountAgencyCounselingTimesSlot/AgentAccountAgencyCounselingTimesSlotsController');
agentAccountAgencyCounselingTimesSlotsRouter.post(
    agentAccountAgencyCounselingTimesSlots.POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.createAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.put(
    agentAccountAgencyCounselingTimesSlots.PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.updateAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.patch(
    agentAccountAgencyCounselingTimesSlots.PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.patchAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.get(
    agentAccountAgencyCounselingTimesSlots.GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOTS,
    controller.getAgentAccountAgencyCounselingTimesSlots
);
agentAccountAgencyCounselingTimesSlotsRouter.get(
    agentAccountAgencyCounselingTimesSlots.GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.getAgentAccountAgencyCounselingTimesSlot
);
agentAccountAgencyCounselingTimesSlotsRouter.delete(
    agentAccountAgencyCounselingTimesSlots.DELETE_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    controller.deleteAgentAccountAgencyCounselingTimesSlot
);

export default agentAccountAgencyCounselingTimesSlotsRouter;
