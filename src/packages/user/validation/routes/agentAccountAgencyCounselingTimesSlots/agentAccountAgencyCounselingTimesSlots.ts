import { agentAccountAgencyCounselingTimesSlots } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyCounselingTimesSlotsValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountAgencyCounselingTimesSlotValidator } from '../../schemas/agentAccountAgencyCounselingTimesSlot/postAgentAccountAgencyCounselingTimesSlot';
import { putAgentAccountAgencyCounselingTimesSlotValidator } from '../../schemas/agentAccountAgencyCounselingTimesSlot/putAgentAccountAgencyCounselingTimesSlot';
import { patchAgentAccountAgencyCounselingTimesSlotValidator } from '../../schemas/agentAccountAgencyCounselingTimesSlot/patchAgentAccountAgencyCounselingTimesSlot';

agentAccountAgencyCounselingTimesSlotsValidationRouter.post(
    agentAccountAgencyCounselingTimesSlots.POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, postAgentAccountAgencyCounselingTimesSlotValidator)
);
agentAccountAgencyCounselingTimesSlotsValidationRouter.put(
    agentAccountAgencyCounselingTimesSlots.PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, putAgentAccountAgencyCounselingTimesSlotValidator)
);
agentAccountAgencyCounselingTimesSlotsValidationRouter.patch(
    agentAccountAgencyCounselingTimesSlots.PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchAgentAccountAgencyCounselingTimesSlotValidator)
);

export default agentAccountAgencyCounselingTimesSlotsValidationRouter;
