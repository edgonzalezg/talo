import type { Metadata } from "next";
import "./globals.css";
import { preferencesScript } from "@/shared/theme/apply-preferences";
import { fontVariables } from "@/shared/theme/fonts";
import { defaultTheme } from "@/shared/theme/generated/registry";

// Pages render their own title, because it depends on the open workspace.
export const metadata: Metadata = {
  metadataBase: new URL("https://talo.edggdev.cloud"),
  description: "Planning, money and files for small teams.",
  openGraph: {
    type: "website",
    siteName: "Talo",
    title: "Talo, open source SaaS dashboard",
    description: "Planning, money and files for small teams.",
  },
  twitter: { card: "summary_large_image" },
};

/** Root document: fonts and stored preferences. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={defaultTheme}
      data-scheme="system"
      data-sidebar="expanded"
      data-scroll-behavior="smooth"
      data-overlayscrollbars-initialize=""
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
      </head>
      <body data-overlayscrollbars-initialize="">{children}</body>
    </html>
  );
}
