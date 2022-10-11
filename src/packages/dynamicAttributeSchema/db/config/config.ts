const mongoose = require('mongoose');
require('dotenv').config();

const config: any = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    default: {
        NOSQL_DB_HOST: process.env.NOSQL_DB_HOST || 'localhost',
        NOSQL_DB_NAME: process.env.NOSQL_DB_NAME || 'waris',
        NOSQL_DB_PORT: process.env.NOSQL_DB_PORT || '27017',
        IS_MONGODB_CLOUD_URL: process.env.IS_MONGODB_CLOUD_URL || false
    },
    development: {
        NOSQL_DB_HOST: process.env.NOSQL_DB_HOST,
        NOSQL_DB_NAME: process.env.NOSQL_DB_NAME,
        NOSQL_DB_PORT: process.env.NOSQL_DB_PORT,
        IS_MONGODB_CLOUD_URL: process.env.IS_MONGODB_CLOUD_URL
    },
    production: {
        NOSQL_DB_HOST: process.env.NOSQL_DB_HOST,
        NOSQL_DB_NAME: process.env.NOSQL_DB_NAME,
        NOSQL_DB_PORT: process.env.NOSQL_DB_PORT,
        IS_MONGODB_CLOUD_URL: process.env.IS_MONGODB_CLOUD_URL
    }
};

const env: any = config[config.NODE_ENV] || config['default'];
const isMongoDbUrl = env.IS_MONGODB_CLOUD_URL;

// const uri = isMongoDbUrl
//     ? env.MONGODB_CLOUD_URL
//     : `mongodb://${env.NOSQL_DB_HOST}:${env.NOSQL_DB_PORT}/${env.NOSQL_DB_NAME}`;

const uri ="mongodb://localhost:27017/waris";

export const connectWithMongoDB = async () => {
    try {
        const options = {
            maxIdleTimeMS: 80000,
            serverSelectionTimeoutMS: 80000,
            socketTimeoutMS: 0,
            connectTimeoutMS: 0
        };

        await mongoose.connect(uri, options);
    } catch (error) {
        console.debug('Cannot connect to the database!', error);
    }
};
