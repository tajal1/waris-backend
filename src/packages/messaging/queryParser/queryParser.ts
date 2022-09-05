'use strict';

const dbMessaging = require('../db/models');
const msgQueryParser = require('sequelize-query')(dbMessaging);

module.exports = msgQueryParser;
