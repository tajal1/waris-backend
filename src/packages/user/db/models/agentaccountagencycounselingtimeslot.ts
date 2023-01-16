'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountAgencyId: DataTypes.INTEGER,
    startTime: DataTypes.DATE,
    minuteDuration: DataTypes.INTEGER,
    isBlocked: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountAgencyCounselingTimeSlot extends Model {
        static associate(models: any) {
            AgentAccountAgencyCounselingTimeSlot.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountAgencyCounselingTimeSlot.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountAgencyCounselingTimeSlot.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountAgencyCounselingTimeSlot.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.startTime) model.startTime = data.startTime;
            if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
            if ('isBlocked' in data) model.isBlocked = data.isBlocked;

            return AgentAccountAgencyCounselingTimeSlot.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.startTime) model.startTime = data.startTime;
            if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
            if ('isBlocked' in data) model.isBlocked = data.isBlocked;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountAgencyCounselingTimeSlot.destroy({ where, transaction });
        }
    }
    AgentAccountAgencyCounselingTimeSlot.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountAgencyCounselingTimeSlot'
    });
    return AgentAccountAgencyCounselingTimeSlot;
};
