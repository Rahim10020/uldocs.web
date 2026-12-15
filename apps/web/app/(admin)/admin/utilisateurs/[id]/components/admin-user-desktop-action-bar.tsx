import {
  type AdminUserActionKind,
  isAdminUserActionLocked,
} from "@/lib/admin-users";
import {
  AdminUserActionTextButton,
  AdminUserPublicProfileIconLink,
} from "./admin-user-action-control";

export function AdminUserDesktopActionBar({
  userId,
  actions,
  protectedAccount,
  isPending,
  onAction,
}: {
  userId: number;
  actions: AdminUserActionKind[];
  protectedAccount: boolean;
  isPending: boolean;
  onAction: (action: AdminUserActionKind) => void;
}) {
  return (
    <aside className="pointer-events-none fixed inset-x-0 bottom-4 z-50 hidden justify-center px-4 sm:flex">
      <div className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-md border border-black-40 bg-white p-2 shadow-md">
        {actions.map((action, index) => (
          <div
            key={action}
            className={index > 0 ? "border-l border-black-80 pl-1" : ""}
          >
            <AdminUserActionTextButton
              action={action}
              disabled={
                isAdminUserActionLocked(action, protectedAccount) || isPending
              }
              onClick={() => onAction(action)}
            />
          </div>
        ))}
        <div
          className={
            actions.length ? "border-l border-black-80 pl-1" : undefined
          }
        >
          <AdminUserPublicProfileIconLink userId={userId} />
        </div>
      </div>
    </aside>
  );
}
