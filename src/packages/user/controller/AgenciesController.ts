import { Agencies } from '../model/agencies';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgency = (req: any, res: any) => {
    return new Agencies()
        .getAgency(req)
        .then((agencies: any) => {
            if (agencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'Agency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agency fetch succeeded.',
                    data: agencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agency fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Agencies()
        .updateAgency(req)
        .then((agencies: any) => {
            if (agencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'Agency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agency update succeeded.',
                    data: agencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agency update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Agencies()
        .createAgency(req)
        .then((agencies: any) => {
            res.status(200).send({
                success: true,
                message: 'Agency creation succeeded.',
                data: agencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agency creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Agencies()
        .patchAgency(req)
        .then((agencies: any) => {
            if (agencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'Agency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agency patch succeeded.',
                    data: agencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agency patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgency = (req: any, res: any) => {
    return new Agencies()
        .deleteAgency(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Agency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Agency delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agency delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencies = (req: any, res: any) => {
    return new Agencies()
        .getAgencies(req)
        .then((agencies: any) => {
            res.status(200).send({
                success: true,
                message: 'Agencies fetch succeeded.',
                data: agencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Agencies fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
