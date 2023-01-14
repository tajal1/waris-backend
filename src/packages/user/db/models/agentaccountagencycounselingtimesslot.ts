'use strict';
import { Model, DataTypes, Transaction } from 'sequelize';

const Attributes = {
    agentAccountAgencyId: DataTypes.INTEGER,
    startTime: DataTypes.DATE,
    minuteDuration: DataTypes.INTEGER,
    isBlocked: DataTypes.BOOLEAN
};

module.exports = (sequelize: any, DataTypes: any) => {
    class AgentAccountAgencyCounselingTimesSlot extends Model {
        static associate(models: any) {
            AgentAccountAgencyCounselingTimesSlot.belongsTo(models.AgentAccountAgency, {
                as: 'agentAccountAgency'
            });
        }

        public static getModelById(id: number, include?: any) {
            return AgentAccountAgencyCounselingTimesSlot.findByPk(id, { include });
        }

        public static getModel(query: any) {
            return AgentAccountAgencyCounselingTimesSlot.findOne(query);
        }

        public static getModelCollection(query: any) {
            return AgentAccountAgencyCounselingTimesSlot.findAndCountAll(query);
        }

        public static createModel(data: any, transaction?: Transaction) {
            const model: any = {};
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.startTime) model.startTime = data.startTime;
            if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
            if ('isBlocked' in data) model.isBlocked = data.isBlocked;

            return AgentAccountAgencyCounselingTimesSlot.create(model, { transaction });
        }

        public static updateModel(model: any, data: any, transaction?: Transaction) {
            if (data.agentAccountAgencyId) model.agentAccountAgencyId = +data.agentAccountAgencyId;
            if (data.startTime) model.startTime = data.startTime;
            if (data.minuteDuration) model.minuteDuration = +data.minuteDuration;
            if ('isBlocked' in data) model.isBlocked = data.isBlocked;

            return model.save({ transaction });
        }

        public static deleteModel(where: any, transaction?: Transaction) {
            return AgentAccountAgencyCounselingTimesSlot.destroy({ where, transaction });
        }
    }
    AgentAccountAgencyCounselingTimesSlot.init(Attributes, {
        sequelize,
        modelName: 'AgentAccountAgencyCounselingTimesSlot'
    });
    return AgentAccountAgencyCounselingTimesSlot;
};
