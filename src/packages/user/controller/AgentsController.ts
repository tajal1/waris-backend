import { Agents } from '../model/agents';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgent = (req: any, res: any) => {
    return new Agents()
        .getAgent(req)
        .then((agents: any) => {
            if (agents === null) {
                res.status(404).send({
                    success: false,
                    message: 'Agent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agent fetch succeeded.',
                    data: agents
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agent fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgent = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Agents()
        .updateAgent(req)
        .then((agents: any) => {
            if (agents === null) {
                res.status(404).send({
                    success: false,
                    message: 'Agent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agent update succeeded.',
                    data: agents
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agent update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgent = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Agents()
        .createAgent(req)
        .then((agents: any) => {
            res.status(200).send({
                success: true,
                message: 'Agent creation succeeded.',
                data: agents
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agent creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgent = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Agents()
        .patchAgent(req)
        .then((agents: any) => {
            if (agents === null) {
                res.status(404).send({
                    success: false,
                    message: 'Agent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agent patch succeeded.',
                    data: agents
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agent patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgent = (req: any, res: any) => {
    return new Agents()
        .deleteAgent(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Agent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agent delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agent delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgents = (req: any, res: any) => {
    return new Agents()
        .getAgents(req)
        .then((agents: any) => {
            res.status(200).send({
                success: true,
                message: 'Agents fetch succeeded.',
                data: agents
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agents fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
