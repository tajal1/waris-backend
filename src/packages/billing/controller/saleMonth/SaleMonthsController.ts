import { SaleMonths } from '../../model/saleMonths/saleMonths';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createSaleMonth = (req: any, res: any) => {
    return new SaleMonths()
        .createSaleMonth(req)
        .then((saleMonth: any) => {
            res.status(200).send({
                success: true,
                message: 'SaleMonth creation succeeded.',
                data: saleMonth
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleMonth creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateSaleMonth = (req: any, res: any) => {
    return new SaleMonths()
        .updateSaleMonth(req)
        .then((saleMonth: any) => {
            if (saleMonth === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleMonth update succeeded.',
                    data: saleMonth
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleMonth update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchSaleMonth = (req: any, res: any) => {
    return new SaleMonths()
        .patchSaleMonth(req)
        .then((saleMonth: any) => {
            if (saleMonth === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleMonth patch succeeded.',
                    data: saleMonth
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleMonth patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getSaleMonths = (req: any, res: any) => {
    return new SaleMonths()
        .getSaleMonths(req)
        .then((saleMonths: any) => {
            res.status(200).send({
                success: true,
                message: 'SaleMonths fetch succeeded.',
                data: saleMonths
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleMonths fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getSaleMonth = (req: any, res: any) => {
    return new SaleMonths()
        .getSaleMonth(req)
        .then((saleMonth: any) => {
            if (saleMonth === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleMonth fetch succeeded.',
                    data: saleMonth
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleMonth fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteSaleMonth = (req: any, res: any) => {
    return new SaleMonths()
        .deleteSaleMonth(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'SaleMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleMonth delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleMonth delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
