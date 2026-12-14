import { Suspense } from "react";
import { ResetPasswordScreen } from "@/app/(auth)/components/reset-password-screen";
import { ResetPasswordSkeleton } from "@/app/(auth)/components/reset-password-skeleton";

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string | string[] }>;
};

export default function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  return (
    <Suspense fallback={<ResetPasswordSkeleton />}>
      <ResetPasswordRoute searchParams={searchParams} />
    </Suspense>
  );
}

async function ResetPasswordRoute({ searchParams }: ResetPasswordPageProps) {
  const { token } = await searchParams;
  const value = Array.isArray(token) ? token[0] : token;

  return <ResetPasswordScreen token={value?.trim() || null} />;
}
