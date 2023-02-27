import Resources from '../model/resources';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getResource = (req: any, res: any) => {
    return new Resources()
        .getResource(req)
        .then((resources: any) => {
            if (resources === null) {
                res.status(404).send({
                    success: false,
                    message: 'Resource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Resource fetch succeeded.',
                    data: resources
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Resource fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateResource = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Resource creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Resources()
        .updateResource(req)
        .then((resources: any) => {
            if (resources === null) {
                res.status(404).send({
                    success: false,
                    message: 'Resource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Resource update succeeded.',
                    data: resources
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Resource update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createResource = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Resource creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Resources()
        .createResource(req)
        .then((resources: any) => {
            res.status(200).send({
                success: true,
                message: 'Resource creation succeeded.',
                data: resources
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Resource creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchResource = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Resource creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Resources()
        .patchResource(req)
        .then((resources: any) => {
            if (resources === null) {
                res.status(404).send({
                    success: false,
                    message: 'Resource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Resource patch succeeded.',
                    data: resources
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Resource patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteResource = (req: any, res: any) => {
    return new Resources()
        .deleteResource(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Resource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Resource delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Resource delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getResources = (req: any, res: any) => {
    return new Resources()
        .getResources(req)
        .then((resources: any) => {
            res.status(200).send({
                success: true,
                message: 'Resources fetch succeeded.',
                data: resources
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Resources fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
