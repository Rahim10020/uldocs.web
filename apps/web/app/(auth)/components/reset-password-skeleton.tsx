import { Skeleton } from "@/components/ui/skeleton";

/** Forme de l'écran de réinitialisation pendant la lecture du jeton. */
export function ResetPasswordSkeleton() {
  return (
    <div className="flex w-full flex-col overflow-hidden bg-white lg:max-w-210 lg:flex-row lg:rounded-lg lg:border lg:border-black-10">
      <Skeleton className="hidden min-h-125 w-[46%] shrink-0 rounded-none lg:block" />
      <div className="flex-1 space-y-5 px-6 py-10 lg:px-10">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}
