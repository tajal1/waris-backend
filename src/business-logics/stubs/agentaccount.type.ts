export type TAgentAccount = {
    id: number;
    agentId: number;
    password: string;
    salt: string;
    domain: string;
    isDisabled: boolean;
    assignedRoleNames: string;
};
