'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ChangeLogAttribute extends Model {
        static associate(models) {
            ChangeLogAttribute.belongsTo(models.ChangeLogDetail, { as: 'changeLogDetail' });
        }
    }
    ChangeLogAttribute.init(
        {
            changeLogDetailId: DataTypes.INTEGER,
            attribute: DataTypes.STRING,
            oldData: DataTypes.STRING,
            newData: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'ChangeLogAttribute'
        }
    );
    ChangeLogAttribute.getChangeLogAttributeById = (id, include = null) => {
        return ChangeLogAttribute.findByPk(id, { include });
    };
    ChangeLogAttribute.getChangeLogAttribute = (query) => {
        return ChangeLogAttribute.findOne(query);
    };
    ChangeLogAttribute.getChangeLogAttributes = (query) => {
        return ChangeLogAttribute.findAndCountAll(query);
    };
    ChangeLogAttribute.createChangeLogAttribute = (data) => {
        const model = {};
        if (data.changeLogDetailId) model.changeLogDetailId = +data.changeLogDetailId;
        if (data.attribute) model.attribute = data.attribute;
        if (data.oldData) model.oldData = data.oldData;
        if (data.newData) model.newData = data.newData;

        return ChangeLogAttribute.create(model);
    };
    ChangeLogAttribute.updateChangeLogAttribute = (model, data) => {
        if (data.changeLogDetailId) model.changeLogDetailId = +data.changeLogDetailId;
        if (data.attribute) model.attribute = data.attribute;
        if (data.oldData) model.oldData = data.oldData;
        if (data.newData) model.newData = data.newData;

        return model.save();
    };
    ChangeLogAttribute.deleteChangeLogAttribute = (where) => {
        return ChangeLogAttribute.destroy({ where });
    };
    return ChangeLogAttribute;
};
