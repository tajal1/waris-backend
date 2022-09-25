import { Schemas } from '../../model/schemas/schemas';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';

export const createSchema = (req: any, res: any) => {
    return new Schemas()
        .createSchema(req)
        .then((schema: any) => {
            res.status(200).send({
                success: true,
                message: 'Schema creation succeeded.',
                data: schema
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Schema creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateSchema = (req: any, res: any) => {
    return new Schemas()
        .updateSchema(req)
        .then((schema: any) => {
            if (schema === null) {
                res.status(404).send({
                    success: false,
                    message: 'Schema reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Schema update succeeded.',
                    data: schema
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Schema update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchSchema = (req: any, res: any) => {
    return new Schemas()
        .patchSchema(req)
        .then((schema: any) => {
            if (schema === null) {
                res.status(404).send({
                    success: false,
                    message: 'Schema reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Schema patch succeeded.',
                    data: schema
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Schema patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getSchemas = (req: any, res: any) => {
    return new Schemas()
        .getSchemas(req)
        .then((schema: any) => {
            res.status(200).send({
                success: true,
                message: 'Schemas fetch succeeded.',
                data: schema
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Schemas fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getSchema = (req: any, res: any) => {
    return new Schemas()
        .getSchema(req)
        .then((schema: any) => {
            if (schema === null) {
                res.status(404).send({
                    success: false,
                    message: 'Schema reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Schema fetch succeeded.',
                    data: schema
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Schema fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteSchema = (req: any, res: any) => {
    return new Schemas()
        .deleteSchema(req)
        .then((deletedSchema: any) => {
            if (!deletedSchema) {
                res.status(404).send({
                    success: false,
                    message: 'Schema reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Schema delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Schema delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
