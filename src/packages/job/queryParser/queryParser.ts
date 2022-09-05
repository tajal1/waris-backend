'use strict';

const dbJob = require('../db/models');
const jobQueryParser = require('sequelize-query')(dbJob);

module.exports = jobQueryParser;
