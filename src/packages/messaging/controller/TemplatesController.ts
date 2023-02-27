import Templates from '../model/templates';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getTemplate = (req: any, res: any) => {
    return new Templates()
        .getTemplate(req)
        .then((templates: any) => {
            if (templates === null) {
                res.status(404).send({
                    success: false,
                    message: 'Template reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Template fetch succeeded.',
                    data: templates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Template fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateTemplate = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Template creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Templates()
        .updateTemplate(req)
        .then((templates: any) => {
            if (templates === null) {
                res.status(404).send({
                    success: false,
                    message: 'Template reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Template update succeeded.',
                    data: templates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Template update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createTemplate = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Template creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Templates()
        .createTemplate(req)
        .then((templates: any) => {
            res.status(200).send({
                success: true,
                message: 'Template creation succeeded.',
                data: templates
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Template creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchTemplate = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Template creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Templates()
        .patchTemplate(req)
        .then((templates: any) => {
            if (templates === null) {
                res.status(404).send({
                    success: false,
                    message: 'Template reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Template patch succeeded.',
                    data: templates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Template patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteTemplate = (req: any, res: any) => {
    return new Templates()
        .deleteTemplate(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Template reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Template delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Template delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getTemplates = (req: any, res: any) => {
    return new Templates()
        .getTemplates(req)
        .then((templates: any) => {
            res.status(200).send({
                success: true,
                message: 'Templates fetch succeeded.',
                data: templates
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Templates fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
