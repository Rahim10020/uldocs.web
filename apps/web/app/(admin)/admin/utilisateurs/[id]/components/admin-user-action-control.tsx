import {
  ArrowDown,
  ArrowDownLeft,
  ArrowUp,
  ExternalLink,
  KeyRound,
  Power,
} from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import type { AdminUserActionKind } from "@/lib/admin-users";
import { ADMIN_USER_ACTION_LABELS } from "@/lib/admin-users";
import { routes } from "@/lib/routes";

export function AdminUserActionTextButton({
  action,
  disabled,
  onClick,
}: {
  action: AdminUserActionKind;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      disabled={disabled}
      onClick={onClick}
      className={actionColor(action)}
      size="sm"
    >
      <AdminUserActionIcon action={action} />
      {ADMIN_USER_ACTION_LABELS[action]}
    </Button>
  );
}

export function AdminUserActionIconButton({
  action,
  disabled,
  userName,
  onClick,
}: {
  action: AdminUserActionKind;
  disabled: boolean;
  userName: string;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      aria-label={`${ADMIN_USER_ACTION_LABELS[action]} — ${userName}`}
      title={ADMIN_USER_ACTION_LABELS[action]}
      disabled={disabled}
      onClick={onClick}
      className={`size-12 min-h-12 min-w-12 p-0 ${actionColor(action)}`}
      size="sm"
    >
      <AdminUserActionIcon action={action} />
    </Button>
  );
}

export function AdminUserPublicProfileIconLink({
  userId,
  size = "compact",
}: {
  userId: number;
  size?: "compact" | "touch";
}) {
  return (
    <ButtonLink
      href={routes.profileById(userId)}
      variant="ghost"
      size="sm"
      aria-label="Voir le profil public"
      title="Voir le profil public"
      className={
        size === "touch" ? "size-12 min-h-12 min-w-12 p-0" : "size-7 px-0"
      }
    >
      <ExternalLink aria-hidden className="size-5" />
    </ButtonLink>
  );
}

function AdminUserActionIcon({ action }: { action: AdminUserActionKind }) {
  switch (action) {
    case "promote":
    case "reactivate":
      return <ArrowUp aria-hidden className="size-5" />;
    case "demote":
      return <ArrowDown aria-hidden className="size-5" />;
    case "suspend":
      return <ArrowDownLeft aria-hidden className="size-5" />;
    case "ban":
      return <Power aria-hidden className="size-5" />;
    case "reset_2fa":
      return <KeyRound aria-hidden className="size-5" />;
  }
}

function actionColor(action: AdminUserActionKind): string {
  switch (action) {
    case "promote":
    case "reactivate":
      return "bg-success text-white hover:opacity-90";
    case "demote":
    case "reset_2fa":
      return "bg-black text-white hover:opacity-90";
    case "suspend":
      return "bg-warning text-white hover:opacity-90";
    case "ban":
      return "bg-error text-white hover:opacity-90";
  }
}
