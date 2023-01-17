'use strict';

const dbChangelog = require('../db/models');
const changelogQueryParser = require('sequelize-query')(dbChangelog);

module.exports = changelogQueryParser;
