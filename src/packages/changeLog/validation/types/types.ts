export interface IUserOperationsStrategy {
    getUser(where: object, childAccount?: boolean, scope?: string | null): Promise<any>;
    getUserById(id: number): Promise<any>;
    createUser(where: object): Promise<any>;
    // TODO: Need to remove type any
    updateUser(model: any, data: object): Promise<any>;
}

export enum Roles {
    // eslint-disable-next-line no-unused-vars
    ADMIN = 'admin',
    // eslint-disable-next-line no-unused-vars
    DOCTOR = 'doctor',
    // eslint-disable-next-line no-unused-vars
    PATIENT = 'patient',
    // eslint-disable-next-line no-unused-vars
    ASSISTANT = 'assistant',
    // eslint-disable-next-line no-unused-vars
    STAFF = 'staff',
    // eslint-disable-next-line no-unused-vars
    RECEPTIONIST = 'receptionist',
    PUBLIC = 'public',
    EMPLOYEE = 'employee'
}

export enum RoleGroup {
    USER = 'user',
    EMPLOYEE = 'employee'
}

export const MASTER_ACCOUNT_EMAIL = 'master@otsuki.co.jp';

export enum UserRole {
    // eslint-disable-next-line no-unused-vars
    PATIENT = 'patient'
}

export type VerificationType = 'mobile' | 'email';

export type resetPasswordRequestType = {
    username: string;
    password: string;
};
