'use strict';

const dbUser = require('../db/models');
const userQueryParser = require('sequelize-query')(dbUser);

module.exports = userQueryParser;
