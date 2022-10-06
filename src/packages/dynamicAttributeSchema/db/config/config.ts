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
    : `mongodb://${env.NoSQL_DB_HOST}:${env.NoSQL_DB_PORT}/${env.NoSQL_DB_NAME}/?ssl=true&replicaSet=globaldb&retrywrites=false&maxIdleTimeMS=120000&appName=@waris@&directConnection=true`;

// mongoose
//     .connect(uri, {
//         useNewUrlParser: true,
//         useCreateIndex: true,
//         useUnifiedTopology: true,
//         useFindAndModify: false
//     })
//     .then(() => {
//         console.log('Connected to the database!');
//     })
//     .catch((error: any) => {
//         console.log('Cannot connect to the database!', error);
//         process.exit();
//     });

export const connectWithMongoDB = () => {
    console.log('uri', uri);
    mongoose
        .connect(uri, {
            useNewUrlParser: true,
            // useCreateIndex: true,
            useUnifiedTopology: true
            // useFindAndModify: false
        })
        .then(() => {
            console.debug('Connected to the database!');
        })
        .catch((error: any) => {
            console.debug('Cannot connect to the database!', error);
            process.exit();
        });
};
