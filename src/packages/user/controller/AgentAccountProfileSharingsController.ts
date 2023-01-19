import { AgentAccountProfileSharings } from '../model/agentAccountProfileSharings';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgentAccountProfileSharing = (req: any, res: any) => {
    return new AgentAccountProfileSharings()
        .getAgentAccountProfileSharing(req)
        .then((agentAccountProfileSharings: any) => {
            if (agentAccountProfileSharings === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfileSharing reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfileSharing fetch succeeded.',
                    data: agentAccountProfileSharings
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfileSharing fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountProfileSharing = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountProfileSharing creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountProfileSharings()
        .updateAgentAccountProfileSharing(req)
        .then((agentAccountProfileSharings: any) => {
            if (agentAccountProfileSharings === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfileSharing reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfileSharing update succeeded.',
                    data: agentAccountProfileSharings
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfileSharing update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgentAccountProfileSharing = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountProfileSharing creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountProfileSharings()
        .createAgentAccountProfileSharing(req)
        .then((agentAccountProfileSharings: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountProfileSharing creation succeeded.',
                data: agentAccountProfileSharings
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfileSharing creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountProfileSharing = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgentAccountProfileSharing creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgentAccountProfileSharings()
        .patchAgentAccountProfileSharing(req)
        .then((agentAccountProfileSharings: any) => {
            if (agentAccountProfileSharings === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfileSharing reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfileSharing patch succeeded.',
                    data: agentAccountProfileSharings
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfileSharing patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountProfileSharing = (req: any, res: any) => {
    return new AgentAccountProfileSharings()
        .deleteAgentAccountProfileSharing(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfileSharing reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfileSharing delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfileSharing delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountProfileSharings = (req: any, res: any) => {
    return new AgentAccountProfileSharings()
        .getAgentAccountProfileSharings(req)
        .then((agentAccountProfileSharings: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountProfileSharings fetch succeeded.',
                data: agentAccountProfileSharings
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfileSharings fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
