"use client";

export type CoupleStatus = "pending" | "active" | "paused";
export type ConfessionResponse = "accepted" | "answer_in_person";

export type ConfessionLocalState = {
  coupleStatus: CoupleStatus;
  latestResponse?: ConfessionResponse;
  relationshipStartDate?: string;
  confessionDate?: string;
  respondedAt?: string;
};

function stateKey(slug: string) {
  return `confession_site:${slug}:state`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function getConfessionState(slug: string): ConfessionLocalState {
  if (typeof window === "undefined") {
    return { coupleStatus: "pending" };
  }

  const stored = window.localStorage.getItem(stateKey(slug));

  if (!stored) {
    const legacyResponse = window.localStorage.getItem("confession_response");

    if (legacyResponse === "accepted") {
      return {
        coupleStatus: "active",
        latestResponse: "accepted",
      };
    }

    if (legacyResponse === "answer_in_person") {
      return {
        coupleStatus: "pending",
        latestResponse: "answer_in_person",
      };
    }

    return { coupleStatus: "pending" };
  }

  try {
    const parsed = JSON.parse(stored) as ConfessionLocalState;
    return {
      coupleStatus: parsed.coupleStatus ?? "pending",
      latestResponse: parsed.latestResponse,
      relationshipStartDate: parsed.relationshipStartDate,
      confessionDate: parsed.confessionDate,
      respondedAt: parsed.respondedAt,
    };
  } catch {
    return { coupleStatus: "pending" };
  }
}

export function setAcceptedState(slug: string) {
  const date = today();
  const state: ConfessionLocalState = {
    coupleStatus: "active",
    latestResponse: "accepted",
    relationshipStartDate: date,
    confessionDate: date,
    respondedAt: new Date().toISOString(),
  };

  window.localStorage.setItem(stateKey(slug), JSON.stringify(state));
  window.localStorage.setItem("confession_response", "accepted");
  return state;
}

export function setAnswerInPersonState(slug: string) {
  const state: ConfessionLocalState = {
    coupleStatus: "pending",
    latestResponse: "answer_in_person",
    respondedAt: new Date().toISOString(),
  };

  window.localStorage.setItem(stateKey(slug), JSON.stringify(state));
  window.localStorage.setItem("confession_response", "answer_in_person");
  return state;
}

export function setPausedState(slug: string) {
  const current = getConfessionState(slug);
  const state: ConfessionLocalState = {
    ...current,
    coupleStatus: "paused",
  };

  window.localStorage.setItem(stateKey(slug), JSON.stringify(state));
  return state;
}

export function resetConfessionState(slug: string) {
  window.localStorage.removeItem(stateKey(slug));
  window.localStorage.removeItem("confession_response");
}
