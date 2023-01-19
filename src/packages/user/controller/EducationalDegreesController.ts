import { EducationalDegrees } from '../model/educationalDegrees';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getEducationalDegree = (req: any, res: any) => {
    return new EducationalDegrees()
        .getEducationalDegree(req)
        .then((educationalDegrees: any) => {
            if (educationalDegrees === null) {
                res.status(404).send({
                    success: false,
                    message: 'EducationalDegree reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'EducationalDegree fetch succeeded.',
                    data: educationalDegrees
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'EducationalDegree fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateEducationalDegree = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'EducationalDegree creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new EducationalDegrees()
        .updateEducationalDegree(req)
        .then((educationalDegrees: any) => {
            if (educationalDegrees === null) {
                res.status(404).send({
                    success: false,
                    message: 'EducationalDegree reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'EducationalDegree update succeeded.',
                    data: educationalDegrees
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'EducationalDegree update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createEducationalDegree = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'EducationalDegree creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new EducationalDegrees()
        .createEducationalDegree(req)
        .then((educationalDegrees: any) => {
            res.status(200).send({
                success: true,
                message: 'EducationalDegree creation succeeded.',
                data: educationalDegrees
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'EducationalDegree creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchEducationalDegree = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'EducationalDegree creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new EducationalDegrees()
        .patchEducationalDegree(req)
        .then((educationalDegrees: any) => {
            if (educationalDegrees === null) {
                res.status(404).send({
                    success: false,
                    message: 'EducationalDegree reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'EducationalDegree patch succeeded.',
                    data: educationalDegrees
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'EducationalDegree patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteEducationalDegree = (req: any, res: any) => {
    return new EducationalDegrees()
        .deleteEducationalDegree(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'EducationalDegree reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'EducationalDegree delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'EducationalDegree delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getEducationalDegrees = (req: any, res: any) => {
    return new EducationalDegrees()
        .getEducationalDegrees(req)
        .then((educationalDegrees: any) => {
            res.status(200).send({
                success: true,
                message: 'EducationalDegrees fetch succeeded.',
                data: educationalDegrees
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'EducationalDegrees fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
