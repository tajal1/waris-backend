export type TQuotation = {
    id: number
    agencyId: number
    jobId: string
    agencyClientId: number
    agentAccountAgencyId: number
    partnerAccountAgencyIds?: string
    clientName: string
    issuanceDate: string
    isIssued: boolean
    postCode: string
    address: string
    quotationUID: string
    subject: string
    validUntil: string
    estSubTotal: number
    unitTerm: string
    costingRemarks: string
    taxRate: number
    tax: number
    remarks?: string
    contractPeriodStart: string
    contractPeriodEnd?: string
    reviewStatus?: string
    isArchived: boolean
}
