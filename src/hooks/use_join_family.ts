//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { useCallback, useEffect, useRef, useState } from "react";

import {
  asks_the_same,
  has_known_ending,
} from "@/components/family/invitation_text";
import {
  announce_invitation_handled,
  is_family_invitation_code,
} from "@/hooks/use_family_invitations";
import { settle_within } from "@/lib/settle_within";
import {
  get_family_invitation,
  join_family,
  preview_invite,
  type FamilyInvitation,
  type InvitePreview,
} from "@/services/api/family";

const REQUEST_TIMEOUT_MS = 15_000;

const SIGNED_OUT_CODES = new Set(["UNAUTHORIZED", "FORBIDDEN"]);

export type JoinFamilyView =
  | { kind: "loading" }
  | { kind: "gone" }
  | { kind: "unreachable" }
  | { kind: "signed_out"; preview: InvitePreview }
  | {
      kind: "invitation";
      invitation: FamilyInvitation;
      rule_changed?: boolean;
    }
  | {
      kind: "joined";
      invitation: FamilyInvitation;
      storage_bytes: number | null;
    };

interface JoinFamilyOptions {
  token: string;
  is_ready: boolean;
  is_authenticated: boolean;
  account_id: string | null;
}

type JoinFamilySession = Omit<JoinFamilyOptions, "is_ready">;

async function read_signed_out_view(token: string): Promise<JoinFamilyView> {
  const preview = await settle_within(
    preview_invite(token),
    REQUEST_TIMEOUT_MS,
  );

  if (preview?.data?.valid) {
    return { kind: "signed_out", preview: preview.data };
  }

  const was_answered =
    preview?.data !== undefined ||
    preview?.status === 400 ||
    preview?.status === 404 ||
    preview?.status === 410;

  return { kind: was_answered ? "gone" : "unreachable" };
}

async function read_view(session: JoinFamilySession): Promise<JoinFamilyView> {
  const { token, is_authenticated } = session;

  if (!token) return { kind: "gone" };

  const status = await settle_within(
    get_family_invitation(token, !is_authenticated),
    REQUEST_TIMEOUT_MS,
  );

  if (status?.data) {
    const invitation = status.data;

    if (invitation.state === "gone") return { kind: "gone" };

    if (invitation.state === "already_member") {
      return {
        kind: "joined",
        invitation,
        storage_bytes: invitation.allocated_storage_bytes,
      };
    }

    if (invitation.state === "ready" && !has_known_ending(invitation)) {
      return { kind: "unreachable" };
    }

    return { kind: "invitation", invitation };
  }

  if (
    status?.server_code === "FAMILY_INVITE_GONE" ||
    status?.status === 400 ||
    status?.status === 422
  ) {
    return { kind: "gone" };
  }

  if (status?.code && SIGNED_OUT_CODES.has(status.code)) {
    return read_signed_out_view(token);
  }

  return { kind: "unreachable" };
}

function shown_confirmation(invitation: FamilyInvitation): boolean | undefined {
  if (typeof invitation.ending_plans_key === "string") return true;
  if (invitation.replaces_plan) return true;

  return invitation.needs_confirmation ? undefined : false;
}

async function join_and_read_view(
  session: JoinFamilySession,
  invitation: FamilyInvitation,
): Promise<JoinFamilyView> {
  const { token, is_authenticated, account_id } = session;
  const shown_key: [string?] =
    typeof invitation.ending_plans_key === "string"
      ? [invitation.ending_plans_key]
      : [];
  const joined = await settle_within(
    join_family(
      token,
      shown_confirmation(invitation),
      !is_authenticated,
      invitation.retention_rule?.version,
      ...shown_key,
    ),
    REQUEST_TIMEOUT_MS,
  );

  if (joined?.data || joined?.server_code === "FAMILY_ALREADY_MEMBER") {
    announce_invitation_handled(account_id, true);

    return {
      kind: "joined",
      invitation,
      storage_bytes:
        joined.data?.allocated_storage_bytes ??
        invitation.allocated_storage_bytes,
    };
  }

  if (joined?.server_code === "FAMILY_RULE_CHANGED") {
    const next = await read_view(session);

    return next.kind === "invitation" ? { ...next, rule_changed: true } : next;
  }

  if (joined?.server_code === "FAMILY_CONFIRMATION_REQUIRED") {
    const next = await read_view(session);

    return next.kind === "invitation" &&
      asks_the_same(invitation, next.invitation)
      ? { kind: "unreachable" }
      : next;
  }

  if (
    is_family_invitation_code(joined?.server_code) ||
    (joined?.code && SIGNED_OUT_CODES.has(joined.code))
  ) {
    return read_view(session);
  }

  return { kind: "unreachable" };
}

export function use_join_family({
  token,
  is_ready,
  is_authenticated,
  account_id,
}: JoinFamilyOptions) {
  const [view, set_view] = useState<JoinFamilyView>({ kind: "loading" });
  const [is_joining, set_is_joining] = useState(false);
  const latest_run = useRef(0);

  const show = useCallback(async (read: () => Promise<JoinFamilyView>) => {
    latest_run.current += 1;
    const own_run = latest_run.current;
    const next = await read();

    if (own_run === latest_run.current) {
      set_view(next);
      set_is_joining(false);
    }
  }, []);

  const open_invitation = useCallback(() => {
    set_view({ kind: "loading" });
    void show(() => read_view({ token, is_authenticated, account_id }));
  }, [token, is_authenticated, account_id, show]);

  const confirm_join = useCallback(
    (invitation: FamilyInvitation) => {
      if (is_joining) return;

      set_is_joining(true);
      void show(() =>
        join_and_read_view({ token, is_authenticated, account_id }, invitation),
      );
    },
    [token, is_authenticated, account_id, is_joining, show],
  );

  useEffect(() => {
    if (!is_ready) return;

    open_invitation();

    return () => {
      latest_run.current += 1;
    };
  }, [is_ready, open_invitation]);

  return { view, is_joining, open_invitation, confirm_join };
}
