import "../globals.css";
import { serif, sans, mono } from "@/lib/fonts";

export default function BioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bio-body">{children}</body>
    </html>
  );
}
