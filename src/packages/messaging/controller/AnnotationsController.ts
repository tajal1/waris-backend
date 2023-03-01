import Annotations from '../model/annotations';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getAnnotation = (req: any, res: any) => {
    return new Annotations()
        .getAnnotation(req)
        .then((annotations: any) => {
            if (annotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'Annotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Annotation fetch succeeded.',
                    data: annotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Annotation fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAnnotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Annotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Annotations()
        .updateAnnotation(req)
        .then((annotations: any) => {
            if (annotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'Annotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Annotation update succeeded.',
                    data: annotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Annotation update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAnnotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Annotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Annotations()
        .createAnnotation(req)
        .then((annotations: any) => {
            res.status(200).send({
                success: true,
                message: 'Annotation creation succeeded.',
                data: annotations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Annotation creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAnnotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Annotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Annotations()
        .patchAnnotation(req)
        .then((annotations: any) => {
            if (annotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'Annotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Annotation patch succeeded.',
                    data: annotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Annotation patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAnnotation = (req: any, res: any) => {
    return new Annotations()
        .deleteAnnotation(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Annotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Annotation delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Annotation delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAnnotations = (req: any, res: any) => {
    return new Annotations()
        .getAnnotations(req)
        .then((annotations: any) => {
            res.status(200).send({
                success: true,
                message: 'Annotations fetch succeeded.',
                data: annotations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Annotations fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
