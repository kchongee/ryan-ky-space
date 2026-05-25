export type CoupleStatus = "pending" | "active" | "paused";
export type ConfessionResponse = "accepted" | "answer_in_person";

export type ConfessionLocalState = {
  coupleStatus: CoupleStatus;
  latestResponse?: ConfessionResponse;
  relationshipStartDate?: string;
  confessionDate?: string;
  respondedAt?: string;
};
