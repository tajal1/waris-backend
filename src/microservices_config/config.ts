const initServices = [
    {
        name: 'User',
        routePath: '../packages/user/routes'
    }
];

const runningServices = () => {
    initServices.forEach((services: any) => {
        const routePath = services.routePath;
        import(routePath);
    });
};

export const SERVICES = runningServices();
