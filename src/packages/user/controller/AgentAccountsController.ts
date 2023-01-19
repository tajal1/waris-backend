import { AgentAccounts } from '../model/agentAccounts';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgentAccount = (req: any, res: any) => {
    return new AgentAccounts()
        .getAgentAccount(req)
        .then((agentAccounts: any) => {
            if (agentAccounts === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccount fetch succeeded.',
                    data: agentAccounts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccount fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccount = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccount creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccounts()
        .updateAgentAccount(req)
        .then((agentAccounts: any) => {
            if (agentAccounts === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccount update succeeded.',
                    data: agentAccounts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccount update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccount = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccount creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccounts()
        .createAgentAccount(req)
        .then((agentAccounts: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccount creation succeeded.',
                data: agentAccounts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccount creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccount = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccount creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccounts()
        .patchAgentAccount(req)
        .then((agentAccounts: any) => {
            if (agentAccounts === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccount patch succeeded.',
                    data: agentAccounts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccount patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccount = (req: any, res: any) => {
    return new AgentAccounts()
        .deleteAgentAccount(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccount delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccount delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccounts = (req: any, res: any) => {
    return new AgentAccounts()
        .getAgentAccounts(req)
        .then((agentAccounts: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccounts fetch succeeded.',
                data: agentAccounts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccounts fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
