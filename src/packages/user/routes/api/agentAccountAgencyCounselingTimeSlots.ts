import { agentAccountAgencyCounselingTimeSlots } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyCounselingTimeSlotsRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/AgentAccountAgencyCounselingTimeSlotsController');

agentAccountAgencyCounselingTimeSlotsRouter.get(
    agentAccountAgencyCounselingTimeSlots.GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    controller.getAgentAccountAgencyCounselingTimeSlot
);
agentAccountAgencyCounselingTimeSlotsRouter.put(
    agentAccountAgencyCounselingTimeSlots.PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    controller.updateAgentAccountAgencyCounselingTimeSlot
);
agentAccountAgencyCounselingTimeSlotsRouter.post(
    agentAccountAgencyCounselingTimeSlots.POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    controller.createAgentAccountAgencyCounselingTimeSlot
);
agentAccountAgencyCounselingTimeSlotsRouter.patch(
    agentAccountAgencyCounselingTimeSlots.PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    controller.patchAgentAccountAgencyCounselingTimeSlot
);
agentAccountAgencyCounselingTimeSlotsRouter.delete(
    agentAccountAgencyCounselingTimeSlots.DELETE_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT,
    controller.deleteAgentAccountAgencyCounselingTimeSlot
);
agentAccountAgencyCounselingTimeSlotsRouter.get(
    agentAccountAgencyCounselingTimeSlots.GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOTS,
    controller.getAgentAccountAgencyCounselingTimeSlots
);

export default agentAccountAgencyCounselingTimeSlotsRouter;
