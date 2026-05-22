"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTranslation } from "@/components/i18n-provider";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useTranslation();

  return (
    <Card className="soft-panel">
      <CardContent className="flex min-h-80 flex-col items-center justify-center p-8 text-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-semibold">{t.errors.somethingNeedsAttention}</h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          {error.message || t.errors.workspaceCouldNotLoad}
        </p>
        <Button className="mt-6" onClick={reset}>
          {t.errors.tryAgain}
        </Button>
      </CardContent>
    </Card>
  );
}
