export type TRolePermission = {
    id: number;
    roleId?: number;
    resourceType: string;
    resource: string;
    action: string;
    attributes?: string;
};
