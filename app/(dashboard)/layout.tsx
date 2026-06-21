import { NextIntlClientProvider } from "next-intl";
import viMessages from "@/messages/vi.json";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/utils/db";
import { Header } from "@/components";
import SessionProvider from "@/utils/SessionProvider";
import Providers from "@/Providers";
import { ThemeProvider } from "@/components/ThemeProvider";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user || user.role !== "admin") {
    redirect("/");
  }

  const messages = viMessages;

  return (
    <NextIntlClientProvider locale="vi" messages={messages}>
      <ThemeProvider>
        <SessionProvider session={session}>
          <Header />
          <Providers>{children}</Providers>
        </SessionProvider>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}
