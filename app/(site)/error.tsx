"use client";

import { ErrorContent } from "@/components/SystemScreens";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorContent onRetry={() => reset()} />;
}
