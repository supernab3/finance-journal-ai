import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ProfileForm } from "@/components/settings/profile-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { updateProfileAction, signOutAction } from "@/app/(app)/settings/actions";
import { requireUser } from "@/lib/auth";
import { fetchProfile } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

export default async function SettingsPage() {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { supabase, user } = await requireUser();
  const profile = await fetchProfile(supabase, user);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.settings.eyebrow}
        title={t.settings.title}
        description={t.settings.description}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
        <Card className="soft-panel">
          <CardHeader>
            <CardTitle>{t.settings.profilePreferences}</CardTitle>
          </CardHeader>
          <CardContent>
            <ProfileForm profile={profile} action={updateProfileAction} />
          </CardContent>
        </Card>

        <Card className="soft-panel">
          <CardHeader>
            <CardTitle>{t.settings.securityPosture}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium">{t.settings.serverSafeguards}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {t.settings.safeguardDescription}
                </p>
              </div>
            </div>
            <Separator className="bg-white/10" />
            <div>
              <p className="text-sm text-muted-foreground">{t.common.signedInAs}</p>
              <p className="mt-1 text-sm font-medium">{user.email}</p>
            </div>
            <form action={signOutAction}>
              <Button variant="outline" className="w-full border-white/10 bg-white/5">
                {t.settings.signOut}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
