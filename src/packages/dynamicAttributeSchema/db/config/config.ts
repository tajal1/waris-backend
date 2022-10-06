const mongoose = require('mongoose');
require('dotenv').config();

const config: any = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    default: {
        NoSQL_DB_HOST: process.env.NoSQL_DB_HOST || 'localhost',
        NoSQL_DB_NAME: process.env.NoSQL_DB_NAME || 'waris',
        NoSQL_DB_PORT: process.env.NoSQL_DB_PORT || '27017',
        IS_MONGODB_CLOUD_URL: process.env.IS_MONGODB_CLOUD_URL || false
    },
    development: {
        NoSQL_DB_HOST: process.env.NoSQL_DB_HOST,
        NoSQL_DB_NAME: process.env.NoSQL_DB_NAME,
        NoSQL_DB_PORT: process.env.NoSQL_DB_PORT,
        IS_MONGODB_CLOUD_URL: process.env.IS_MONGODB_CLOUD_URL
    },
    production: {
        NoSQL_DB_HOST: process.env.NoSQL_DB_HOST,
        NoSQL_DB_NAME: process.env.NoSQL_DB_NAME,
        NoSQL_DB_PORT: process.env.NoSQL_DB_PORT,
        IS_MONGODB_CLOUD_URL: process.env.IS_MONGODB_CLOUD_URL
    }
};

const env: any = config[config.NODE_ENV] || config['default'];
const isMongoDbUrl = JSON.parse(env.IS_MONGODB_CLOUD_URL);

const uri = isMongoDbUrl
    ? env.MONGODB_CLOUD_URL
    : `mongodb://${env.NoSQL_DB_HOST}:${env.NoSQL_DB_PORT}/${env.NoSQL_DB_NAME}`;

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
