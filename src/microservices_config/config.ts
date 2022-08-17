const initServices = [
    {
        name: 'User',
        routePath: '../packages/user/routes'
    }
];

const importServicesPackagesRoutes = () => {
    initServices.forEach((services: any) => {
        const routePath = services.routePath;
        import(routePath);
    });
};

export const USE_CONFIGURED_SERVICE_PACKAGE_ROUTES = importServicesPackagesRoutes;
