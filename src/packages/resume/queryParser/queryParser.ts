'use strict';

const dbResume = require('../db/models');
const resumeQueryParser = require('sequelize-query')(dbResume);

module.exports = resumeQueryParser;
