import { TemplateAnnotations } from '../model/templateAnnotations';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getTemplateAnnotation = (req: any, res: any) => {
    return new TemplateAnnotations()
        .getTemplateAnnotation(req)
        .then((templateAnnotations: any) => {
            if (templateAnnotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAnnotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAnnotation fetch succeeded.',
                    data: templateAnnotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAnnotation fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateTemplateAnnotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'TemplateAnnotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new TemplateAnnotations()
        .updateTemplateAnnotation(req)
        .then((templateAnnotations: any) => {
            if (templateAnnotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAnnotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAnnotation update succeeded.',
                    data: templateAnnotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAnnotation update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createTemplateAnnotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'TemplateAnnotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new TemplateAnnotations()
        .createTemplateAnnotation(req)
        .then((templateAnnotations: any) => {
            res.status(200).send({
                success: true,
                message: 'TemplateAnnotation creation succeeded.',
                data: templateAnnotations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAnnotation creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchTemplateAnnotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'TemplateAnnotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new TemplateAnnotations()
        .patchTemplateAnnotation(req)
        .then((templateAnnotations: any) => {
            if (templateAnnotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAnnotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAnnotation patch succeeded.',
                    data: templateAnnotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAnnotation patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteTemplateAnnotation = (req: any, res: any) => {
    return new TemplateAnnotations()
        .deleteTemplateAnnotation(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAnnotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAnnotation delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAnnotation delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getTemplateAnnotations = (req: any, res: any) => {
    return new TemplateAnnotations()
        .getTemplateAnnotations(req)
        .then((templateAnnotations: any) => {
            res.status(200).send({
                success: true,
                message: 'TemplateAnnotations fetch succeeded.',
                data: templateAnnotations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAnnotations fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
