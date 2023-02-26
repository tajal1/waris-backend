'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    saleBillId: DataTypes.INTEGER,
    expectedBillingDate: DataTypes.DATE,
    billAmount: DataTypes.FLOAT,
    expenseAmount: DataTypes.FLOAT,
    memo: DataTypes.STRING,
    isSaleRequestConfirmed: DataTypes.BOOLEAN,
    isProcessed: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class SaleBillMonth extends Model {
        static associate(models: any) {
            SaleBillMonth.belongsTo(models.SaleBill, {
                as: 'saleBill'
            });
        }

        public static getModelById(id: number, include?: any) {
            return SaleBillMonth.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return SaleBillMonth.findOne(query);
        }

        public static getModelCollection(query: any) {
            return SaleBillMonth.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.saleBillId) model.saleBillId = +data.saleBillId;
            if (data.expectedBillingDate) model.expectedBillingDate = data.expectedBillingDate;
            if (data.billAmount) model.billAmount = +data.billAmount;
            if (data.expenseAmount) model.expenseAmount = +data.expenseAmount;
            if (data.memo) model.memo = data.memo;
            if ('isSaleRequestConfirmed' in data) model.isSaleRequestConfirmed = data.isSaleRequestConfirmed;
            if ('isProcessed' in data) model.isProcessed = data.isProcessed;

            return SaleBillMonth.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.saleBillId) model.saleBillId = +data.saleBillId;
            if (data.expectedBillingDate) model.expectedBillingDate = data.expectedBillingDate;
            if (data.billAmount) model.billAmount = +data.billAmount;
            if (data.expenseAmount) model.expenseAmount = +data.expenseAmount;
            if (data.memo) model.memo = data.memo;
            if ('isSaleRequestConfirmed' in data) model.isSaleRequestConfirmed = data.isSaleRequestConfirmed;
            if ('isProcessed' in data) model.isProcessed = data.isProcessed;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return SaleBillMonth.destroy({ where, transaction });
        }
    }
    SaleBillMonth.init(Attributes, {
        sequelize,
        modelName: 'SaleBillMonth'
    });
    return SaleBillMonth;
};
