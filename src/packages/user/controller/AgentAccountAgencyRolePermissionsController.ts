import { AgentAccountAgencyRolePermissions } from '../model/agentAccountAgencyRolePermissions';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgentAccountAgencyRolePermission = (req: any, res: any) => {
    return new AgentAccountAgencyRolePermissions()
        .getAgentAccountAgencyRolePermission(req)
        .then((agentAccountAgencyRolePermissions: any) => {
            if (agentAccountAgencyRolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyRolePermission fetch succeeded.',
                    data: agentAccountAgencyRolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyRolePermission fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountAgencyRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyRolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyRolePermissions()
        .updateAgentAccountAgencyRolePermission(req)
        .then((agentAccountAgencyRolePermissions: any) => {
            if (agentAccountAgencyRolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyRolePermission update succeeded.',
                    data: agentAccountAgencyRolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyRolePermission update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccountAgencyRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyRolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyRolePermissions()
        .createAgentAccountAgencyRolePermission(req)
        .then((agentAccountAgencyRolePermissions: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyRolePermission creation succeeded.',
                data: agentAccountAgencyRolePermissions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyRolePermission creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountAgencyRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyRolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyRolePermissions()
        .patchAgentAccountAgencyRolePermission(req)
        .then((agentAccountAgencyRolePermissions: any) => {
            if (agentAccountAgencyRolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyRolePermission patch succeeded.',
                    data: agentAccountAgencyRolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyRolePermission patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountAgencyRolePermission = (req: any, res: any) => {
    return new AgentAccountAgencyRolePermissions()
        .deleteAgentAccountAgencyRolePermission(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyRolePermission delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyRolePermission delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountAgencyRolePermissions = (req: any, res: any) => {
    return new AgentAccountAgencyRolePermissions()
        .getAgentAccountAgencyRolePermissions(req)
        .then((agentAccountAgencyRolePermissions: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyRolePermissions fetch succeeded.',
                data: agentAccountAgencyRolePermissions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyRolePermissions fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
