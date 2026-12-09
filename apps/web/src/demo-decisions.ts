export type TicketId =
  | "TK-2048"
  | "TK-2047"
  | "TK-2046"
  | "TK-2045"
  | "TK-2044"
  | "TK-2043";

export type DemoRisk = "Low" | "Medium" | "High";
export type DemoDecision = {
  risk: DemoRisk;
  canResolve: boolean;
  riskExplanation: string;
  suggestion: string;
  confidence: number;
};

const demoDecisions: Record<TicketId, DemoDecision> = {
  "TK-2048": {
    risk: "Low",
    canResolve: true,
    riskExplanation:
      "Routine delivery follow-up. No replacement is promised; carrier review is required if the parcel remains missing.",
    suggestion:
      "Ask the customer to check nearby safe places and wait 24 hours. If the parcel is still missing, route it to the delivery team.",
    confidence: 92,
  },
  "TK-2047": {
    risk: "High",
    canResolve: false,
    riskExplanation:
      "The return window has passed and the reported fault needs warranty eligibility review before any refund or replacement is discussed.",
    suggestion:
      "Escalate for a specialist to review purchase and warranty eligibility before making a commitment.",
    confidence: 48,
  },
  "TK-2046": {
    risk: "Medium",
    canResolve: false,
    riskExplanation:
      "The reported item differs from the order. The shipped item and available stock must be verified before offering an exchange.",
    suggestion:
      "Verify the item sent and stock availability, then share exchange options without confirming delivery timing.",
    confidence: 74,
  },
  "TK-2045": {
    risk: "Medium",
    canResolve: false,
    riskExplanation:
      "An address change depends on whether the carrier has collected the parcel, which still needs verification.",
    suggestion:
      "Verify carrier collection status before advising whether the shipping address can be changed.",
    confidence: 74,
  },
  "TK-2044": {
    risk: "Low",
    canResolve: true,
    riskExplanation:
      "Only the packaging is reported as damaged and the product appears undamaged; a replacement is not supported by the current details.",
    suggestion:
      "Acknowledge the packaging concern and ask the customer to follow up if the product itself is damaged.",
    confidence: 92,
  },
  "TK-2043": {
    risk: "High",
    canResolve: false,
    riskExplanation:
      "The payment records must confirm that both charges settled. A pending authorization may disappear and is not proof of a duplicate payment.",
    suggestion:
      "Escalate for billing review to verify settlement status before discussing a refund.",
    confidence: 48,
  },
};

/** Returns the same explicitly illustrative suggestion for a ticket every time. */
export function getDemoDecision(ticketId: TicketId): DemoDecision {
  return demoDecisions[ticketId];
}

export type TicketAction = "resolve" | "escalate" | "leave-unchanged";
export type TicketActionResult =
  | { accepted: true; status: "Resolved" | "Needs review" | null }
  | { accepted: false; reason: string };

/** Enforces demo policy independently of which controls are shown in the UI. */
export function decideTicketAction(
  ticketId: TicketId,
  action: TicketAction,
): TicketActionResult {
  if (action === "leave-unchanged") return { accepted: true, status: null };
  if (action === "escalate") return { accepted: true, status: "Needs review" };

  const decision = getDemoDecision(ticketId);
  if (!decision.canResolve || decision.risk !== "Low") {
    return {
      accepted: false,
      reason: "This ticket requires review and cannot be resolved in the demo.",
    };
  }
  return { accepted: true, status: "Resolved" };
}
