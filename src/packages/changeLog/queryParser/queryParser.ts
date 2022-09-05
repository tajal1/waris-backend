'use strict';

const dbChnageLog = require('../db/models');
const changeLogQueryParser = require('sequelize-query')(dbChnageLog);

module.exports = changeLogQueryParser;
