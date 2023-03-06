export type TContract = {
    id: number
    jobProgressId: number
    partnerContractIntentionId?: number
    contractType: string
    contractOpsType: string
    contractDate: string
    opsPeriodStart: string
    opsPeriodEnd: string
    isFortyDayPriorAlert: boolean
    alertDate?: string
    rewardUnit: string
    rewardUnitRemarks: string
    rewardPrice: number
    manHoursUnit: string
    manHours: number
    opsDetails?: string
    isExpensePayment: boolean
    businessMemo?: string
    shouldCheckOpsReport: boolean
    isNoWithholdingTax: boolean
    isDirectEmployment: boolean
    isPhysicalWork: boolean
    billingMemo?: string
    isBelowSixMonthsWork: boolean
    cannotRetireUntilDate?: string
    retirementDate?: string
}
