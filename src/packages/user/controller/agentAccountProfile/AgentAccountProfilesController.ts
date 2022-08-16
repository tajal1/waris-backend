import { AgentAccountProfiles } from '../../model/agentAccountProfiles/agentAccountProfiles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createAgentAccountProfile = (req: any, res: any) => {
    return new AgentAccountProfiles()
        .createAgentAccountProfile(req)
        .then((agentAccountProfile: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountProfile creation succeeded.',
                data: agentAccountProfile
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfile creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgentAccountProfile = (req: any, res: any) => {
    return new AgentAccountProfiles()
        .updateAgentAccountProfile(req)
        .then((agentAccountProfile: any) => {
            if (agentAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfile update succeeded.',
                    data: agentAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfile update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgentAccountProfile = (req: any, res: any) => {
    return new AgentAccountProfiles()
        .patchAgentAccountProfile(req)
        .then((agentAccountProfile: any) => {
            if (agentAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfile patch succeeded.',
                    data: agentAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfile patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgentAccountProfiles = (req: any, res: any) => {
    return new AgentAccountProfiles()
        .getAgentAccountProfiles(req)
        .then((agentAccountProfiles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgentAccountProfiles fetch succeeded.',
                data: agentAccountProfiles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfiles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgentAccountProfile = (req: any, res: any) => {
    return new AgentAccountProfiles()
        .getAgentAccountProfile(req)
        .then((agentAccountProfile: any) => {
            if (agentAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfile fetch succeeded.',
                    data: agentAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfile fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgentAccountProfile = (req: any, res: any) => {
    return new AgentAccountProfiles()
        .deleteAgentAccountProfile(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgentAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgentAccountProfile delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgentAccountProfile delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
