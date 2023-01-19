import { PartnerAccounts } from '../model/partnerAccounts';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccount = (req: any, res: any) => {
    return new PartnerAccounts()
        .getPartnerAccount(req)
        .then((partnerAccounts: any) => {
            if (partnerAccounts === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccount fetch succeeded.',
                    data: partnerAccounts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccount fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccount = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccount creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccounts()
        .updatePartnerAccount(req)
        .then((partnerAccounts: any) => {
            if (partnerAccounts === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccount update succeeded.',
                    data: partnerAccounts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccount update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccount = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccount creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccounts()
        .createPartnerAccount(req)
        .then((partnerAccounts: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccount creation succeeded.',
                data: partnerAccounts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccount creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccount = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccount creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccounts()
        .patchPartnerAccount(req)
        .then((partnerAccounts: any) => {
            if (partnerAccounts === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccount patch succeeded.',
                    data: partnerAccounts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccount patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccount = (req: any, res: any) => {
    return new PartnerAccounts()
        .deletePartnerAccount(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccount reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccount delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccount delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccounts = (req: any, res: any) => {
    return new PartnerAccounts()
        .getPartnerAccounts(req)
        .then((partnerAccounts: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccounts fetch succeeded.',
                data: partnerAccounts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccounts fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
