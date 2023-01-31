import AgentAccountRoles from '../model/agentAccountRoles';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getAgentAccountRole = (req: any, res: any) => {
    return new AgentAccountRoles()
        .getAgentAccountRole(req)
        .then((agentAccountRoles: any) => {
            if (agentAccountRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountRole fetch succeeded.',
                    data: agentAccountRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountRole fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountRoles()
        .updateAgentAccountRole(req)
        .then((agentAccountRoles: any) => {
            if (agentAccountRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountRole update succeeded.',
                    data: agentAccountRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountRole update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccountRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountRoles()
        .createAgentAccountRole(req)
        .then((agentAccountRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountRole creation succeeded.',
                data: agentAccountRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountRole creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountRoles()
        .patchAgentAccountRole(req)
        .then((agentAccountRoles: any) => {
            if (agentAccountRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountRole patch succeeded.',
                    data: agentAccountRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountRole patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountRole = (req: any, res: any) => {
    return new AgentAccountRoles()
        .deleteAgentAccountRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountRole delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountRole delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountRoles = (req: any, res: any) => {
    return new AgentAccountRoles()
        .getAgentAccountRoles(req)
        .then((agentAccountRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountRoles fetch succeeded.',
                data: agentAccountRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountRoles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
