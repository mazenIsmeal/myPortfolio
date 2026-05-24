import type { Metadata } from "next";
import "../globals.css";
import { ThemeProvider } from "../components/ThemeProvider";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

export const metadata: Metadata = {
  title: "Mazen Ashraf — Frontend Developer",
  description: "Portfolio of Mazen Ashraf, a Front-End Developer specializing in React, Next.js, and Tailwind CSS.",
};

export default async function RootLayout({ children, params }: { children: React.ReactNode, params: Promise<{locale: string}> }) {
  const { locale } = await params;
  const messages = await getMessages();
  console.log(locale);
  

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>{children}</ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
