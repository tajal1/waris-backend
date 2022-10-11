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

const uri ="mongodb://adminWaris:cejBas-wusgy9-qagxen@docdb-2022-10-06-10-20-17.cluster-c3edf5uganbf.ap-northeast-1.docdb.amazonaws.com:27017/waris?tls=true&tlsCAFile=/Users/jmc/Documents/waris/rds-combined-ca-bundle.pem&replicaSet=rs0&readPreference=secondaryPreferred&retryWrites=false";

export const connectWithMongoDB = async () => {
    try {
        const options = {
            maxIdleTimeMS: 80000,
            serverSelectionTimeoutMS: 80000,
            socketTimeoutMS: 0,
            ssl: true,
            sslValidate: false,
            connectTimeoutMS: 100000,
            keepAlive: true,
        };

        await mongoose.connect(uri, options);
    } catch (error) {
        console.debug('Cannot connect to the database!', error);
    }
};
