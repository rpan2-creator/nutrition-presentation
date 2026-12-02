import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "What's in your bowl? — final presentation",
  description: "Ruilin Wu and Lexuan Pan, E-Learning Design, CMU: a nutrition module and an A/B test of self-explanation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
