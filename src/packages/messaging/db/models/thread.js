'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Thread extends Model {
        static associate(models) {
            Thread.hasMany(models.ThreadMessage, { as: 'threadMessages', sourceKey: 'id' });
            Thread.hasMany(models.ThreadDraft, { as: 'threadDrafts', sourceKey: 'id' });
            Thread.hasMany(models.ThreadUser, { as: 'threadUsers', sourceKey: 'id' });
        }
    }
    Thread.init(
        {
            agencyId: DataTypes.INTEGER,
            ownerId: DataTypes.INTEGER,
            group: DataTypes.INTEGER,
            filterTag: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'Thread'
        }
    );
    Thread.getThreadById = (id, include = null) => {
        return Thread.findByPk(id, { include });
    };
    Thread.getThread = (query) => {
        return Thread.findOne(query);
    };
    Thread.getThreads = (query) => {
        return Thread.findAndCountAll(query);
    };
    Thread.createThread = (data) => {
        const model = {};
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.ownerId) model.ownerId = +data.ownerId;
        if (data.group) model.group = +data.group;
        if (data.filterTag) model.filterTag = data.filterTag;

        return Thread.create(model);
    };
    Thread.updateThread = (model, data) => {
        if (data.agencyId) model.agencyId = +data.agencyId;
        if (data.ownerId) model.ownerId = +data.ownerId;
        if (data.group) model.group = +data.group;
        if (data.filterTag) model.filterTag = data.filterTag;

        return model.save();
    };
    Thread.deleteThread = (where) => {
        return Thread.destroy({ where });
    };
    return Thread;
};
