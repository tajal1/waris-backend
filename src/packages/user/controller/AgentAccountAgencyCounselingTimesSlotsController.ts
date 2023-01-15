import { AgentAccountAgencyCounselingTimesSlots } from '../model/agentAccountAgencyCounselingTimesSlots';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgentAccountAgencyCounselingTimesSlot = (req: any, res: any) => {
    return new AgentAccountAgencyCounselingTimesSlots()
        .getAgentAccountAgencyCounselingTimesSlot(req)
        .then((agentAccountAgencyCounselingTimesSlots: any) => {
            if (agentAccountAgencyCounselingTimesSlots === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimesSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimesSlot fetch succeeded.',
                    data: agentAccountAgencyCounselingTimesSlots
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimesSlot fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountAgencyCounselingTimesSlot = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult) {
        res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyCounselingTimesSlot creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyCounselingTimesSlots()
        .updateAgentAccountAgencyCounselingTimesSlot(req)
        .then((agentAccountAgencyCounselingTimesSlots: any) => {
            if (agentAccountAgencyCounselingTimesSlots === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimesSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimesSlot update succeeded.',
                    data: agentAccountAgencyCounselingTimesSlots
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimesSlot update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccountAgencyCounselingTimesSlot = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult) {
        res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyCounselingTimesSlot creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyCounselingTimesSlots()
        .createAgentAccountAgencyCounselingTimesSlot(req)
        .then((agentAccountAgencyCounselingTimesSlots: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyCounselingTimesSlot creation succeeded.',
                data: agentAccountAgencyCounselingTimesSlots
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimesSlot creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountAgencyCounselingTimesSlot = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult) {
        res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyCounselingTimesSlot creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyCounselingTimesSlots()
        .patchAgentAccountAgencyCounselingTimesSlot(req)
        .then((agentAccountAgencyCounselingTimesSlots: any) => {
            if (agentAccountAgencyCounselingTimesSlots === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimesSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimesSlot patch succeeded.',
                    data: agentAccountAgencyCounselingTimesSlots
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimesSlot patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountAgencyCounselingTimesSlot = (req: any, res: any) => {
    return new AgentAccountAgencyCounselingTimesSlots()
        .deleteAgentAccountAgencyCounselingTimesSlot(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimesSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimesSlot delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimesSlot delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountAgencyCounselingTimesSlots = (req: any, res: any) => {
    return new AgentAccountAgencyCounselingTimesSlots()
        .getAgentAccountAgencyCounselingTimesSlots(req)
        .then((agentAccountAgencyCounselingTimesSlots: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyCounselingTimesSlots fetch succeeded.',
                data: agentAccountAgencyCounselingTimesSlots
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimesSlots fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
