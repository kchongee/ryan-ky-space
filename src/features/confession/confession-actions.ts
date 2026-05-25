"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import {
  getCoupleBySlug,
  getLatestConfessionResponse,
} from "@/lib/supabase/queries";
import type {
  CoupleStatus,
  ConfessionResponseKind,
} from "@/lib/supabase/types";

export type ConfessionStateSnapshot = {
  coupleStatus: CoupleStatus;
  latestResponse?: ConfessionResponseKind;
  relationshipStartDate?: string;
  confessionDate?: string;
  respondedAt?: string;
};

export async function getConfessionSnapshot(
  slug: string,
): Promise<ConfessionStateSnapshot> {
  const couple = await getCoupleBySlug(slug);

  if (!couple) {
    return { coupleStatus: "pending" };
  }

  const latest = await getLatestConfessionResponse(couple.id);

  return {
    coupleStatus: couple.status,
    latestResponse: latest?.response,
    relationshipStartDate: couple.relationship_start_date ?? undefined,
    confessionDate: couple.confession_date ?? undefined,
    respondedAt: latest?.responded_at,
  };
}

export async function acceptConfessionAction(
  slug: string,
): Promise<ConfessionStateSnapshot> {
  const couple = await getCoupleBySlug(slug);
  if (!couple) {
    throw new Error("找不到这个小网站的配置。");
  }

  const supabase = getSupabaseAdmin();
  const today = new Date().toISOString().slice(0, 10);

  const { error: updateError } = await supabase
    .from("couples")
    .update({
      status: "active",
      relationship_start_date: couple.relationship_start_date ?? today,
      confession_date: couple.confession_date ?? today,
    })
    .eq("id", couple.id);

  if (updateError) {
    throw new Error(`update couples failed: ${updateError.message}`);
  }

  const { error: insertError } = await supabase
    .from("confession_responses")
    .insert({
      couple_id: couple.id,
      response: "accepted",
    });

  if (insertError) {
    throw new Error(`insert confession_responses failed: ${insertError.message}`);
  }

  revalidatePath(`/love/${slug}`);
  revalidatePath(`/love/${slug}/accepted`);
  revalidatePath("/space", "layout");

  return getConfessionSnapshot(slug);
}

export async function answerInPersonAction(
  slug: string,
): Promise<ConfessionStateSnapshot> {
  const couple = await getCoupleBySlug(slug);
  if (!couple) {
    throw new Error("找不到这个小网站的配置。");
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("confession_responses").insert({
    couple_id: couple.id,
    response: "answer_in_person",
  });

  if (error) {
    throw new Error(`insert confession_responses failed: ${error.message}`);
  }

  revalidatePath(`/love/${slug}`);
  revalidatePath(`/love/${slug}/answer-in-person`);

  return getConfessionSnapshot(slug);
}

export async function setCoupleStatusAction(
  slug: string,
  status: CoupleStatus,
): Promise<ConfessionStateSnapshot> {
  const couple = await getCoupleBySlug(slug);
  if (!couple) {
    throw new Error("找不到这个小网站的配置。");
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("couples")
    .update({ status })
    .eq("id", couple.id);

  if (error) {
    throw new Error(`update couples failed: ${error.message}`);
  }

  revalidatePath(`/love/${slug}`);
  revalidatePath("/space", "layout");
  revalidatePath("/admin");

  return getConfessionSnapshot(slug);
}

export async function resetCoupleAction(
  slug: string,
): Promise<ConfessionStateSnapshot> {
  const couple = await getCoupleBySlug(slug);
  if (!couple) {
    throw new Error("找不到这个小网站的配置。");
  }

  const supabase = getSupabaseAdmin();

  const { error: deleteError } = await supabase
    .from("confession_responses")
    .delete()
    .eq("couple_id", couple.id);
  if (deleteError) {
    throw new Error(`delete confession_responses failed: ${deleteError.message}`);
  }

  const { error: updateError } = await supabase
    .from("couples")
    .update({
      status: "pending",
      relationship_start_date: null,
      confession_date: null,
    })
    .eq("id", couple.id);
  if (updateError) {
    throw new Error(`reset couples failed: ${updateError.message}`);
  }

  revalidatePath(`/love/${slug}`);
  revalidatePath("/space", "layout");
  revalidatePath("/admin");

  return getConfessionSnapshot(slug);
}
