'use strict';

const db = require('../db/models');
const queryParser = require('sequelize-query')(db);

module.exports = queryParser;
