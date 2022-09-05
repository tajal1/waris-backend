import { ChangeLogDetails } from '../../model/changeLogDetails/changeLogDetails';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createChangeLogDetail = (req: any, res: any) => {
    return new ChangeLogDetails()
        .createChangeLogDetail(req)
        .then((changeLogDetail: any) => {
            res.status(200).send({
                success: true,
                message: 'ChangeLogDetail creation succeeded.',
                data: changeLogDetail
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogDetail creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateChangeLogDetail = (req: any, res: any) => {
    return new ChangeLogDetails()
        .updateChangeLogDetail(req)
        .then((changeLogDetail: any) => {
            if (changeLogDetail === null) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogDetail update succeeded.',
                    data: changeLogDetail
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogDetail update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchChangeLogDetail = (req: any, res: any) => {
    return new ChangeLogDetails()
        .patchChangeLogDetail(req)
        .then((changeLogDetail: any) => {
            if (changeLogDetail === null) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogDetail patch succeeded.',
                    data: changeLogDetail
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogDetail patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getChangeLogDetails = (req: any, res: any) => {
    return new ChangeLogDetails()
        .getChangeLogDetails(req)
        .then((changeLogDetails: any) => {
            res.status(200).send({
                success: true,
                message: 'ChangeLogDetails fetch succeeded.',
                data: changeLogDetails
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogDetails fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getChangeLogDetail = (req: any, res: any) => {
    return new ChangeLogDetails()
        .getChangeLogDetail(req)
        .then((changeLogDetail: any) => {
            if (changeLogDetail === null) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogDetail fetch succeeded.',
                    data: changeLogDetail
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogDetail fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteChangeLogDetail = (req: any, res: any) => {
    return new ChangeLogDetails()
        .deleteChangeLogDetail(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogDetail delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogDetail delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
