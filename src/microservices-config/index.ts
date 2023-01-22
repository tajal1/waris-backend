import fs from 'fs';
import { IRC } from 'lib-irc';
import path from 'path';
import { connectWithMongoDB } from '../packages/dynamicAttributeSchema/db/config/config';
import { microservices, microservicesPath, resourcePath, routePath } from './config';

// sequence in array is important
const initServices = [
    {
        name: microservices.user.name,
        routePath: `${microservicesPath}${microservices.user.path}${routePath}`,
        resourcePath: `${microservicesPath}${microservices.user.path}${resourcePath}`
    },
    {
        name: microservices.billing.name,
        routePath: `${microservicesPath}${microservices.billing.path}${routePath}`,
        resourcePath: `${microservicesPath}${microservices.billing.path}${resourcePath}`
    },
    {
        name: microservices.changeLog.name,
        routePath: `${microservicesPath}${microservices.changeLog.path}${routePath}`,
        resourcePath: `${microservicesPath}${microservices.changeLog.path}${resourcePath}`
    },
    {
        name: microservices.job.name,
        routePath: `${microservicesPath}${microservices.job.path}${routePath}`,
        resourcePath: `${microservicesPath}${microservices.job.path}${resourcePath}`
    },
    {
        name: microservices.messaging.name,
        routePath: `${microservicesPath}${microservices.messaging.path}${routePath}`,
        resourcePath: `${microservicesPath}${microservices.messaging.path}${resourcePath}`
    },
    {
        name: microservices.resume.name,
        routePath: `${microservicesPath}${microservices.resume.path}${routePath}`,
        resourcePath: `${microservicesPath}${microservices.resume.path}${resourcePath}`
    },
    {
        name: microservices.dynamicAttributeSchema.name,
        routePath: `${microservicesPath}${microservices.dynamicAttributeSchema.path}${routePath}`
        // TODO: have to implement IRC protocol (IResComm)
        // resourcePath: `${microservicesPath}${microservices.billing.path}${resourcePath}`
    },
    // Default response
    {
        name: 'DefaultResponse',
        routePath: './defaultResponse'
    }
];

/**
 * Loads all the service-models (repositories) into the local IRC instance
 */
const addServiceResourcesToIRCResPool = (modelsDir: string) => {
    fs.readdirSync(path.join(__dirname, modelsDir))
        .filter((file) => {
            return file.indexOf('.') !== 0 && (file.slice(-3) === '.ts' || file.slice(-3) === '.js');
        })
        .forEach((file) => {
            const className = file.charAt(0).toUpperCase() + file.slice(0, -3).slice(1);
            const Class = require(path.join(modelsDir, file));
            if (Class.default) IRC.instance.addToResPool(className, new Class.default());
        });
};

const importServicesPackagesRoutes = () => {
    initServices.forEach((services: any) => {
        const { name, routePath, resourcePath } = services;

        // Add service routers to the app server
        import(routePath);

        // Load resources into IRC
        if (resourcePath) addServiceResourcesToIRCResPool(resourcePath);

        // Connect to nosql db
        if (name === 'DynamicAttributeSchema') connectWithMongoDB();
    });
};

export const USE_CONFIGURED_SERVICE_PACKAGE_ROUTES = importServicesPackagesRoutes;
