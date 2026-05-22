import { AppShell } from "@/components/app/app-shell";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user } = await requireUser();

  return <AppShell userEmail={user.email}>{children}</AppShell>;
}
