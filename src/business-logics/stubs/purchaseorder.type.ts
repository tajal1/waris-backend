export type TPurchaseOrder = {
    id: number
    quotationId: number
    agentAccountAgencyId: number
    partnerAccountAgencyId: number
    partnerName: string
    purchaseOrderUID: string
    title: string
    subTitle?: string
    subTotal: number
    unitTerm: string
    costingRemarks: string
    taxRate: number
    tax?: number
    periodStart: string
    periodEnd: string
    issueDate: string
    contractType?: string
    reviewStatus?: string
    isIssued: boolean
    remarks?: string
}
