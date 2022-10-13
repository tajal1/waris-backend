import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
import { AgencySchemas } from '../../model/agencySchemas/agencySchemas';

export const createAgencySchema = (req: any, res: any) => {
    return new AgencySchemas()
        .createAgencySchema(req)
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
export const updateAgencySchema = (req: any, res: any) => {
    return new AgencySchemas()
        .updateAgencySchema(req)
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
export const patchAgencySchema = (req: any, res: any) => {
    return new AgencySchemas()
        .patchAgencySchema(req)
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
export const getAgencySchemas = (req: any, res: any) => {
    return new AgencySchemas()
        .getAgencySchemas(req)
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

export const getAgencySchema = (req: any, res: any) => {
    return new AgencySchemas()
        .getAgencySchema(req)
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
export const deleteAgencySchema = (req: any, res: any) => {
    return new AgencySchemas()
        .deleteAgencySchema(req)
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
