import { connectWithMongoDB } from '../packages/dynamicAttributeSchema/db/config/config';

const initServices = [
    {
        name: 'User',
        routePath: '../packages/user/routes'
    },
    {
        name: 'Billing',
        routePath: '../packages/billing/routes'
    },
    {
        name: 'ChangeLog',
        routePath: '../packages/changeLog/routes'
    },
    {
        name: 'Job',
        routePath: '../packages/job/routes'
    },
    {
        name: 'Messaging',
        routePath: '../packages/messaging/routes'
    },
    {
        name: 'Resume',
        routePath: '../packages/resume/routes'
    },
    {
        name: 'DynamicAttributeSchema',
        routePath: '../packages/dynamicAttributeSchema/routes'
    },
    // Default response
    {
        name: 'DefaultResponse',
        routePath: './defaultResponse'
    }
];

const importServicesPackagesRoutes = () => {
    initServices.forEach((services: any) => {
        const { routePath, name } = services;

        import(routePath);

        if (name === 'DynamicAttributeSchema') {
            connectWithMongoDB();
        }
    });
};

export const USE_CONFIGURED_SERVICE_PACKAGE_ROUTES = importServicesPackagesRoutes;
