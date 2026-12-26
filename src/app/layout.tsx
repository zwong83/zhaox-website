import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import { AskZhaoX } from "@/components/layout/ask-zhaox";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteMotion } from "@/components/layout/site-motion";
import { profile } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${profile.brandName} — ${profile.role}`, template: `%s | ${profile.brandName}` },
  description: profile.summary,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteMotion>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <SiteHeader />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <SiteFooter />
          <AskZhaoX />
        </SiteMotion>
      </body>
    </html>
  );
}
