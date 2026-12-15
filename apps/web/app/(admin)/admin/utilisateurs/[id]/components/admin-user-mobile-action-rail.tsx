"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  type AdminUserActionKind,
  isAdminUserActionLocked,
} from "@/lib/admin-users";
import {
  AdminUserActionIconButton,
  AdminUserPublicProfileIconLink,
} from "./admin-user-action-control";

export function AdminUserMobileActionRail({
  userId,
  userName,
  actions,
  protectedAccount,
  isPending,
  onAction,
}: {
  userId: number;
  userName: string;
  actions: AdminUserActionKind[];
  protectedAccount: boolean;
  isPending: boolean;
  onAction: (action: AdminUserActionKind) => void;
}) {
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const firstAction = actions[0];

  return (
    <aside className="pointer-events-none fixed right-3 top-24 z-50 sm:hidden">
      <div className="pointer-events-auto flex max-h-[calc(100dvh-7rem)] flex-col items-center overflow-y-auto rounded-md border border-black-40 bg-white p-2 shadow-md">
        {firstAction ? (
          <AdminUserActionIconButton
            action={firstAction}
            disabled={
              isAdminUserActionLocked(firstAction, protectedAccount) ||
              isPending
            }
            userName={userName}
            onClick={() => onAction(firstAction)}
          />
        ) : (
          <AdminUserPublicProfileIconLink userId={userId} size="touch" />
        )}

        {firstAction ? (
          <>
            <div
              id={panelId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid w-full overflow-hidden transition-[grid-template-rows,opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                isOpen
                  ? "grid-rows-[1fr] translate-y-0 opacity-100"
                  : "grid-rows-[0fr] -translate-y-2 opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                {actions.slice(1).map((action) => (
                  <div
                    key={action}
                    className="mt-2 border-t border-black-30 pt-2"
                  >
                    <AdminUserActionIconButton
                      action={action}
                      disabled={
                        isAdminUserActionLocked(action, protectedAccount) ||
                        isPending
                      }
                      userName={userName}
                      onClick={() => onAction(action)}
                    />
                  </div>
                ))}
                <div className="mt-2 border-t border-black-30 pt-2">
                  <AdminUserPublicProfileIconLink
                    userId={userId}
                    size="touch"
                  />
                </div>
              </div>
            </div>
            <div className="mt-2 w-full border-t border-black-30 pt-2">
              <Button
                type="button"
                aria-label={
                  isOpen ? "Replier les actions" : "Afficher les actions"
                }
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen((open) => !open)}
                variant="ghost"
                size="sm"
                className="size-12 min-h-12 min-w-12 p-0"
              >
                <ChevronDown
                  aria-hidden
                  className={`size-6 transition-transform duration-300 motion-reduce:transition-none ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </Button>
            </div>
          </>
        ) : null}
      </div>
    </aside>
  );
}
