import { AgencyHolidays } from '../model/agencyHolidays';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyHoliday = (req: any, res: any) => {
    return new AgencyHolidays()
        .getAgencyHoliday(req)
        .then((agencyHolidays: any) => {
            if (agencyHolidays === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyHoliday reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyHoliday fetch succeeded.',
                    data: agencyHolidays
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyHoliday fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyHoliday = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyHoliday creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyHolidays()
        .updateAgencyHoliday(req)
        .then((agencyHolidays: any) => {
            if (agencyHolidays === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyHoliday reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyHoliday update succeeded.',
                    data: agencyHolidays
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyHoliday update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyHoliday = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyHoliday creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyHolidays()
        .createAgencyHoliday(req)
        .then((agencyHolidays: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyHoliday creation succeeded.',
                data: agencyHolidays
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyHoliday creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyHoliday = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyHoliday creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyHolidays()
        .patchAgencyHoliday(req)
        .then((agencyHolidays: any) => {
            if (agencyHolidays === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyHoliday reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyHoliday patch succeeded.',
                    data: agencyHolidays
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyHoliday patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyHoliday = (req: any, res: any) => {
    return new AgencyHolidays()
        .deleteAgencyHoliday(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyHoliday reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyHoliday delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyHoliday delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyHolidays = (req: any, res: any) => {
    return new AgencyHolidays()
        .getAgencyHolidays(req)
        .then((agencyHolidays: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyHolidays fetch succeeded.',
                data: agencyHolidays
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyHolidays fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
