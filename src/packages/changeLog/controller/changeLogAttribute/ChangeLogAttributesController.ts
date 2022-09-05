import { ChangeLogAttributes } from '../../model/changeLogAttributes/changeLogAttributes';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createChangeLogAttribute = (req: any, res: any) => {
    return new ChangeLogAttributes()
        .createChangeLogAttribute(req)
        .then((changeLogAttribute: any) => {
            res.status(200).send({
                success: true,
                message: 'ChangeLogAttribute creation succeeded.',
                data: changeLogAttribute
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogAttribute creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateChangeLogAttribute = (req: any, res: any) => {
    return new ChangeLogAttributes()
        .updateChangeLogAttribute(req)
        .then((changeLogAttribute: any) => {
            if (changeLogAttribute === null) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogAttribute update succeeded.',
                    data: changeLogAttribute
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogAttribute update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchChangeLogAttribute = (req: any, res: any) => {
    return new ChangeLogAttributes()
        .patchChangeLogAttribute(req)
        .then((changeLogAttribute: any) => {
            if (changeLogAttribute === null) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogAttribute patch succeeded.',
                    data: changeLogAttribute
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogAttribute patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getChangeLogAttributes = (req: any, res: any) => {
    return new ChangeLogAttributes()
        .getChangeLogAttributes(req)
        .then((changeLogAttributes: any) => {
            res.status(200).send({
                success: true,
                message: 'ChangeLogAttributes fetch succeeded.',
                data: changeLogAttributes
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogAttributes fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getChangeLogAttribute = (req: any, res: any) => {
    return new ChangeLogAttributes()
        .getChangeLogAttribute(req)
        .then((changeLogAttribute: any) => {
            if (changeLogAttribute === null) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogAttribute fetch succeeded.',
                    data: changeLogAttribute
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogAttribute fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteChangeLogAttribute = (req: any, res: any) => {
    return new ChangeLogAttributes()
        .deleteChangeLogAttribute(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ChangeLogAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ChangeLogAttribute delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ChangeLogAttribute delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
