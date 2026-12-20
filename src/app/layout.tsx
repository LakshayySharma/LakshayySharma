import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import "./impact.css";

const title = "Lakshay Sharma — Senior Frontend Engineer";
const description =
  "Lakshay Sharma, senior frontend engineer at Solveda, a Saksoft company. Explore my Next.js migration, storefront performance and checkout work.";
export const metadata: Metadata = {
  metadataBase: new URL("https://lakshay.dev"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = {
  themeColor: "#130f0e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
