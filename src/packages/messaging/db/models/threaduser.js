'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class ThreadUser extends Model {
        static associate(models) {
            ThreadUser.belongsTo(models.Thread, { as: 'thread' });
        }
    }
    ThreadUser.init(
        {
            threadId: DataTypes.INTEGER,
            userId: DataTypes.INTEGER,
            group: DataTypes.STRING,
            actions: DataTypes.STRING
        },
        {
            sequelize,
            modelName: 'ThreadUser'
        }
    );
    ThreadUser.getThreadUserById = (id, include = null) => {
        return ThreadUser.findByPk(id, { include });
    };
    ThreadUser.getThreadUser = (query) => {
        return ThreadUser.findOne(query);
    };
    ThreadUser.getThreadUsers = (query) => {
        return ThreadUser.findAndCountAll(query);
    };
    ThreadUser.createThreadUser = (data) => {
        const model = {};
        if (data.threadId) model.threadId = +data.threadId;
        if (data.userId) model.userId = +data.userId;
        if (data.group) model.group = data.group;
        if (data.actions) model.actions = data.actions;

        return ThreadUser.create(model);
    };
    ThreadUser.updateThreadUser = (model, data) => {
        if (data.threadId) model.threadId = +data.threadId;
        if (data.userId) model.userId = +data.userId;
        if (data.group) model.group = data.group;
        if (data.actions) model.actions = data.actions;

        return model.save();
    };
    ThreadUser.deleteThreadUser = (where) => {
        return ThreadUser.destroy({ where });
    };
    return ThreadUser;
};
