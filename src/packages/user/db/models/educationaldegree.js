'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class EducationalDegree extends Model {
        static associate(models) {}
    }
    EducationalDegree.init(
        {
            name: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'EducationalDegree'
        }
    );
    EducationalDegree.getEducationalDegreeById = (id, include = null) => {
        return EducationalDegree.findByPk(id, { include });
    };
    EducationalDegree.getEducationalDegree = (query) => {
        return EducationalDegree.findOne(query);
    };
    EducationalDegree.getEducationalDegrees = (query) => {
        return EducationalDegree.findAndCountAll(query);
    };
    EducationalDegree.createEducationalDegree = (data) => {
        const model = {};
        if (data.name) model.name = data.name;

        return EducationalDegree.create(model);
    };
    EducationalDegree.updateEducationalDegree = (model, data) => {
        if (data.name) model.name = data.name;

        return model.save();
    };
    EducationalDegree.deleteEducationalDegree = (where) => {
        return EducationalDegree.destroy({ where });
    };
    return EducationalDegree;
};
