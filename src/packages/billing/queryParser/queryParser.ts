'use strict';

const dbBilling = require('../db/models');
const billingQueryParser = require('sequelize-query')(dbBilling);

module.exports = billingQueryParser;
