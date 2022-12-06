'use strict';

const db = require('../db/models');
const userQueryParser = require('sequelize-query')(db);

module.exports = userQueryParser;
