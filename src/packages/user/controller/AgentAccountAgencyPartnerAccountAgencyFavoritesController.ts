import { AgentAccountAgencyPartnerAccountAgencyFavorites } from '../model/agentAccountAgencyPartnerAccountAgencyFavorites';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgentAccountAgencyPartnerAccountAgencyFavorite = (req: any, res: any) => {
    return new AgentAccountAgencyPartnerAccountAgencyFavorites()
        .getAgentAccountAgencyPartnerAccountAgencyFavorite(req)
        .then((agentAccountAgencyPartnerAccountAgencyFavorites: any) => {
            if (agentAccountAgencyPartnerAccountAgencyFavorites === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite fetch succeeded.',
                    data: agentAccountAgencyPartnerAccountAgencyFavorites
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorite fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountAgencyPartnerAccountAgencyFavorite = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyPartnerAccountAgencyFavorite creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyPartnerAccountAgencyFavorites()
        .updateAgentAccountAgencyPartnerAccountAgencyFavorite(req)
        .then((agentAccountAgencyPartnerAccountAgencyFavorites: any) => {
            if (agentAccountAgencyPartnerAccountAgencyFavorites === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite update succeeded.',
                    data: agentAccountAgencyPartnerAccountAgencyFavorites
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorite update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccountAgencyPartnerAccountAgencyFavorite = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyPartnerAccountAgencyFavorite creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyPartnerAccountAgencyFavorites()
        .createAgentAccountAgencyPartnerAccountAgencyFavorite(req)
        .then((agentAccountAgencyPartnerAccountAgencyFavorites: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorite creation succeeded.',
                data: agentAccountAgencyPartnerAccountAgencyFavorites
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorite creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountAgencyPartnerAccountAgencyFavorite = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountAgencyPartnerAccountAgencyFavorite creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountAgencyPartnerAccountAgencyFavorites()
        .patchAgentAccountAgencyPartnerAccountAgencyFavorite(req)
        .then((agentAccountAgencyPartnerAccountAgencyFavorites: any) => {
            if (agentAccountAgencyPartnerAccountAgencyFavorites === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite patch succeeded.',
                    data: agentAccountAgencyPartnerAccountAgencyFavorites
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorite patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountAgencyPartnerAccountAgencyFavorite = (req: any, res: any) => {
    return new AgentAccountAgencyPartnerAccountAgencyFavorites()
        .deleteAgentAccountAgencyPartnerAccountAgencyFavorite(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountAgencyPartnerAccountAgencyFavorite delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorite delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountAgencyPartnerAccountAgencyFavorites = (req: any, res: any) => {
    return new AgentAccountAgencyPartnerAccountAgencyFavorites()
        .getAgentAccountAgencyPartnerAccountAgencyFavorites(req)
        .then((agentAccountAgencyPartnerAccountAgencyFavorites: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorites fetch succeeded.',
                data: agentAccountAgencyPartnerAccountAgencyFavorites
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountAgencyPartnerAccountAgencyFavorites fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
