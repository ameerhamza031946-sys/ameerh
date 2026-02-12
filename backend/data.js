const documents = [
    {
        id: "doc_1",
        name: "Vendor_LLM_Agreement.pdf",
        project: "Alpha Legal",
        updatedAt: "2023-11-20T10:00:00Z",
        status: "FLAGGED",
        type: "Contract",
        overallScore: 72,
        flags: 12,
        date: "Oct 24, 2023",
        clauses: [
            {
                id: "c1",
                section: "4.1",
                title: "Liability Cap",
                content: "The total aggregate liability of the Service Provider under or in connection with this Agreement shall be limited to the total fees paid by the Client in the three (3) months preceding the event giving rise to the claim.",
                riskLevel: "CRITICAL",
                riskScore: 8.2,
                violation: "The current 3-month liability cap is considered 'unreasonably restrictive' under standard commercial benchmarks and may be unenforceable in several jurisdictions.",
                citation: "CC Clause Guide 2023",
                marketStandard: "12 Months",
                riskExposure: "High",
                alternative: "...shall be limited to the total fees paid by the Client in the twelve (12) months preceding the event, or $500,000, whichever is greater."
            },
            {
                id: "c2",
                section: "4.3",
                title: "Indemnification",
                content: "The Client agrees to indemnify and hold harmless the Service Provider against all claims arising from third-party usage of the deliverables provided under this statement of work without prior written consent.",
                riskLevel: "MEDIUM",
                riskScore: 5.4,
                violation: "The indemnification clause is overly broad and does not include standard exceptions for Service Provider negligence.",
                citation: "Standard Liability Framework v4",
                marketStandard: "Mutual Indemnity",
                riskExposure: "Medium",
                alternative: "The Client agrees to indemnify and hold harmless the Service Provider, except in cases of gross negligence or willful misconduct by the Service Provider..."
            }
        ]
    },
    {
        id: "doc_2",
        name: "Internal_Privacy_Policy.pdf",
        project: "HR Compliance",
        updatedAt: "2023-11-19T14:30:00Z",
        status: "CLEARED",
        type: "Policy",
        overallScore: 94,
        flags: 0,
        date: "Oct 22, 2023",
        clauses: []
    },
    {
        id: "doc_3",
        name: "GDPR_Compliance_Review.docx",
        project: "Legal Audit",
        updatedAt: "2023-11-18T09:15:00Z",
        status: "CAUTION",
        type: "GDPR",
        overallScore: 84,
        flags: 4,
        date: "Oct 20, 2023",
        clauses: [
             {
                id: "c3",
                section: "2.5",
                title: "Data Retention",
                content: "Personal data shall be stored indefinitely for historical and statistical purposes.",
                riskLevel: "HIGH",
                riskScore: 7.5,
                violation: "Indefinite retention of personal data violates GDPR's storage limitation principle.",
                citation: "GDPR Article 5(1)(e)",
                marketStandard: "Specific retention periods",
                riskExposure: "High",
                alternative: "Personal data shall be retained only for as long as necessary to fulfill the purposes for which it was collected, not exceeding 5 years."
            }
        ]
    }
];

const dashboardStats = {
    overallScore: 84,
    totalScanned: 1284,
    activeRisks: 12,
    trend: [
        { date: "Oct 1", score: 78 },
        { date: "Oct 10", score: 82 },
        { date: "Oct 20", score: 80 },
        { date: "Oct 30", score: 84 }
    ]
};

module.exports = { documents, dashboardStats };
