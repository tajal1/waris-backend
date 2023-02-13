import ContractMemos from '../model/contractMemos';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getContractMemo = (req: any, res: any) => {
    return new ContractMemos()
        .getContractMemo(req)
        .then((contractMemos: any) => {
            if (contractMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'ContractMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ContractMemo fetch succeeded.',
                    data: contractMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ContractMemo fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateContractMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ContractMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ContractMemos()
        .updateContractMemo(req)
        .then((contractMemos: any) => {
            if (contractMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'ContractMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ContractMemo update succeeded.',
                    data: contractMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ContractMemo update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createContractMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ContractMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ContractMemos()
        .createContractMemo(req)
        .then((contractMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'ContractMemo creation succeeded.',
                data: contractMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ContractMemo creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchContractMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ContractMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ContractMemos()
        .patchContractMemo(req)
        .then((contractMemos: any) => {
            if (contractMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'ContractMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ContractMemo patch succeeded.',
                    data: contractMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ContractMemo patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteContractMemo = (req: any, res: any) => {
    return new ContractMemos()
        .deleteContractMemo(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ContractMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ContractMemo delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ContractMemo delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getContractMemos = (req: any, res: any) => {
    return new ContractMemos()
        .getContractMemos(req)
        .then((contractMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'ContractMemos fetch succeeded.',
                data: contractMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ContractMemos fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
