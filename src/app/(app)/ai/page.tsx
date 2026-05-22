import { PageHeader } from "@/components/page-header";
import { AiAssistantPanel } from "@/components/ai/ai-assistant-panel";
import { requireUser } from "@/lib/auth";
import { DEFAULT_CURRENCY } from "@/lib/constants";
import { fetchLatestInsights } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getCurrentLocale } from "@/lib/i18n-server";

export default async function AiAssistantPage() {
  const locale = await getCurrentLocale();
  const t = getDictionary(locale);
  const { supabase, user } = await requireUser();
  const latestInsights = await fetchLatestInsights(supabase, user.id);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t.ai.eyebrow}
        title={t.ai.title}
        description={t.ai.description}
      />
      <AiAssistantPanel latestInsights={latestInsights} currency={DEFAULT_CURRENCY} />
    </div>
  );
}
