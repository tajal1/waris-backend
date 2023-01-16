const mongoose = require('mongoose');

const config: any = {
    NODE_ENV: process.env.NODE_ENV || 'production',
    default: {
        NOSQL_DB_HOST: process.env.NOSQL_DB_HOST || 'localhost',
        NOSQL_DB_NAME: process.env.NOSQL_DB_NAME || 'waris',
        NOSQL_DB_PORT: process.env.NOSQL_DB_PORT || '27017',
        MONGODB_CLOUD_URL: process.env.MONGODB_CLOUD_URL
    },
    development: {
        NOSQL_DB_HOST: process.env.NOSQL_DB_HOST || 'localhost',
        NOSQL_DB_NAME: process.env.NOSQL_DB_NAME || 'waris',
        NOSQL_DB_PORT: process.env.NOSQL_DB_PORT || '27017',
        MONGODB_CLOUD_URL: process.env.MONGODB_CLOUD_URL
    },
    production: {
        NOSQL_DB_HOST: process.env.NOSQL_DB_HOST,
        NOSQL_DB_NAME: process.env.NOSQL_DB_NAME,
        NOSQL_DB_PORT: process.env.NOSQL_DB_PORT,
        MONGODB_CLOUD_URL: process.env.MONGODB_CLOUD_URL
    }
};

const env: any = config[config.NODE_ENV];
const mongodbCloudUrl = env.MONGODB_CLOUD_URL;

const uri =
    mongodbCloudUrl && mongodbCloudUrl.length > 0
        ? env.MONGODB_CLOUD_URL
        : `mongodb://${env.NOSQL_DB_HOST}:${env.NOSQL_DB_PORT}/${env.NOSQL_DB_NAME}`;

export const connectWithMongoDB = async () => {
    try {
        const options = {
            maxIdleTimeMS: 80000,
            serverSelectionTimeoutMS: 80000,
            socketTimeoutMS: 0,
            // ssl: true,
            // sslValidate: false,
            connectTimeoutMS: 100000,
            keepAlive: true
        };

        mongoose.set('strictQuery', true);
        await mongoose.connect(uri, options);
    } catch (error) {
        console.debug('Cannot connect to the database!', error);
    }
};
