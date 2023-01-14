'use strict';

const dbMessaging = require('../db/models');
const messagingQueryParser = require('sequelize-query')(dbMessaging);

module.exports = messagingQueryParser;
