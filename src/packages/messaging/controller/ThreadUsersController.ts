import { ThreadUsers } from '../model/threadUsers';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThreadUser = (req: any, res: any) => {
    return new ThreadUsers()
        .getThreadUser(req)
        .then((threadUsers: any) => {
            if (threadUsers === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadUser reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadUser fetch succeeded.',
                    data: threadUsers
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadUser fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThreadUser = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadUser creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadUsers()
        .updateThreadUser(req)
        .then((threadUsers: any) => {
            if (threadUsers === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadUser reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadUser update succeeded.',
                    data: threadUsers
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadUser update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThreadUser = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadUser creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadUsers()
        .createThreadUser(req)
        .then((threadUsers: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadUser creation succeeded.',
                data: threadUsers
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadUser creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThreadUser = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadUser creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadUsers()
        .patchThreadUser(req)
        .then((threadUsers: any) => {
            if (threadUsers === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadUser reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadUser patch succeeded.',
                    data: threadUsers
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadUser patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThreadUser = (req: any, res: any) => {
    return new ThreadUsers()
        .deleteThreadUser(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadUser reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadUser delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadUser delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreadUsers = (req: any, res: any) => {
    return new ThreadUsers()
        .getThreadUsers(req)
        .then((threadUsers: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadUsers fetch succeeded.',
                data: threadUsers
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadUsers fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
