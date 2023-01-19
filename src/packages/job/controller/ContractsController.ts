import { Contracts } from '../model/contracts';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getContract = (req: any, res: any) => {
    return new Contracts()
        .getContract(req)
        .then((contracts: any) => {
            if (contracts === null) {
                res.status(404).send({
                    success: false,
                    message: 'Contract reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contract fetch succeeded.',
                    data: contracts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contract fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateContract = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Contract creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Contracts()
        .updateContract(req)
        .then((contracts: any) => {
            if (contracts === null) {
                res.status(404).send({
                    success: false,
                    message: 'Contract reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contract update succeeded.',
                    data: contracts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contract update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createContract = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Contract creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Contracts()
        .createContract(req)
        .then((contracts: any) => {
            res.status(200).send({
                success: true,
                message: 'Contract creation succeeded.',
                data: contracts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contract creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchContract = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Contract creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Contracts()
        .patchContract(req)
        .then((contracts: any) => {
            if (contracts === null) {
                res.status(404).send({
                    success: false,
                    message: 'Contract reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contract patch succeeded.',
                    data: contracts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contract patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteContract = (req: any, res: any) => {
    return new Contracts()
        .deleteContract(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Contract reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contract delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contract delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getContracts = (req: any, res: any) => {
    return new Contracts()
        .getContracts(req)
        .then((contracts: any) => {
            res.status(200).send({
                success: true,
                message: 'Contracts fetch succeeded.',
                data: contracts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contracts fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
