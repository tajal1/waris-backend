import { AgentAccountAgencyCounselingTimeSlots } from '../model/agentAccountAgencyCounselingTimeSlots';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgentAccountAgencyCounselingTimeSlot = (req: any, res: any) => {
    return new AgentAccountAgencyCounselingTimeSlots()
        .getAgentAccountAgencyCounselingTimeSlot(req)
        .then((agentAccountAgencyCounselingTimeSlots: any) => {
            if (agentAccountAgencyCounselingTimeSlots === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimeSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimeSlot fetch succeeded.',
                    data: agentAccountAgencyCounselingTimeSlots
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimeSlot fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountAgencyCounselingTimeSlot = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyCounselingTimeSlot creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyCounselingTimeSlots()
        .updateAgentAccountAgencyCounselingTimeSlot(req)
        .then((agentAccountAgencyCounselingTimeSlots: any) => {
            if (agentAccountAgencyCounselingTimeSlots === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimeSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimeSlot update succeeded.',
                    data: agentAccountAgencyCounselingTimeSlots
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimeSlot update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccountAgencyCounselingTimeSlot = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyCounselingTimeSlot creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyCounselingTimeSlots()
        .createAgentAccountAgencyCounselingTimeSlot(req)
        .then((agentAccountAgencyCounselingTimeSlots: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyCounselingTimeSlot creation succeeded.',
                data: agentAccountAgencyCounselingTimeSlots
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimeSlot creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountAgencyCounselingTimeSlot = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyCounselingTimeSlot creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyCounselingTimeSlots()
        .patchAgentAccountAgencyCounselingTimeSlot(req)
        .then((agentAccountAgencyCounselingTimeSlots: any) => {
            if (agentAccountAgencyCounselingTimeSlots === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimeSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimeSlot patch succeeded.',
                    data: agentAccountAgencyCounselingTimeSlots
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimeSlot patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountAgencyCounselingTimeSlot = (req: any, res: any) => {
    return new AgentAccountAgencyCounselingTimeSlots()
        .deleteAgentAccountAgencyCounselingTimeSlot(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyCounselingTimeSlot reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyCounselingTimeSlot delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimeSlot delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountAgencyCounselingTimeSlots = (req: any, res: any) => {
    return new AgentAccountAgencyCounselingTimeSlots()
        .getAgentAccountAgencyCounselingTimeSlots(req)
        .then((agentAccountAgencyCounselingTimeSlots: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyCounselingTimeSlots fetch succeeded.',
                data: agentAccountAgencyCounselingTimeSlots
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyCounselingTimeSlots fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
