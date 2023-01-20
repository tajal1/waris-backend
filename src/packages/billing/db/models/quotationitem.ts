'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    quotationId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    unitPrice: DataTypes.FLOAT,
    quantity: DataTypes.INTEGER,
    unit: DataTypes.ENUM('subject', 'month', 'time', 'day'),
    isTaxed: DataTypes.BOOLEAN,
    taxRate: DataTypes.FLOAT,
    tax: DataTypes.FLOAT,
    price: DataTypes.FLOAT,
    remarks: DataTypes.STRING
};

module.exports = (sequelize: any, DataTypes: any) => {
    class QuotationItem extends Model {
        static associate(models: any) {
            QuotationItem.belongsTo(models.Quotation, {
                as: 'quotation'
            });
        }

        public static getModelById(id: number, include?: any) {
            return QuotationItem.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return QuotationItem.findOne(query);
        }

        public static getModelCollection(query: any) {
            return QuotationItem.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.name) model.name = data.name;
            if (data.unitPrice) model.unitPrice = +data.unitPrice;
            if (data.quantity) model.quantity = +data.quantity;
            if (data.unit) model.unit = data.unit;
            if ('isTaxed' in data) model.isTaxed = data.isTaxed;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.price) model.price = +data.price;
            if (data.remarks) model.remarks = data.remarks;

            return QuotationItem.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.quotationId) model.quotationId = +data.quotationId;
            if (data.name) model.name = data.name;
            if (data.unitPrice) model.unitPrice = +data.unitPrice;
            if (data.quantity) model.quantity = +data.quantity;
            if (data.unit) model.unit = data.unit;
            if ('isTaxed' in data) model.isTaxed = data.isTaxed;
            if (data.taxRate) model.taxRate = +data.taxRate;
            if (data.tax) model.tax = +data.tax;
            if (data.price) model.price = +data.price;
            if (data.remarks) model.remarks = data.remarks;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return QuotationItem.destroy({ where, transaction });
        }
    }
    QuotationItem.init(Attributes, {
        sequelize,
        modelName: 'QuotationItem'
    });
    return QuotationItem;
};
