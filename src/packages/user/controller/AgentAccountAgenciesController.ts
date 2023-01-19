import { AgentAccountAgencies } from '../model/agentAccountAgencies';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgentAccountAgency = (req: any, res: any) => {
    return new AgentAccountAgencies()
        .getAgentAccountAgency(req)
        .then((agentAccountAgencies: any) => {
            if (agentAccountAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgency fetch succeeded.',
                    data: agentAccountAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgency fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencies()
        .updateAgentAccountAgency(req)
        .then((agentAccountAgencies: any) => {
            if (agentAccountAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgency update succeeded.',
                    data: agentAccountAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgency update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccountAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencies()
        .createAgentAccountAgency(req)
        .then((agentAccountAgencies: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgency creation succeeded.',
                data: agentAccountAgencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgency creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencies()
        .patchAgentAccountAgency(req)
        .then((agentAccountAgencies: any) => {
            if (agentAccountAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgency patch succeeded.',
                    data: agentAccountAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgency patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountAgency = (req: any, res: any) => {
    return new AgentAccountAgencies()
        .deleteAgentAccountAgency(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgency delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgency delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountAgencies = (req: any, res: any) => {
    return new AgentAccountAgencies()
        .getAgentAccountAgencies(req)
        .then((agentAccountAgencies: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencies fetch succeeded.',
                data: agentAccountAgencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencies fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
