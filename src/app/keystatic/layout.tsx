import KeystaticApp from "./keystatic";

export const metadata = { title: "Redação · EconomiaPA", robots: { index: false } };

export default function Layout() {
  return (
    <html lang="pt-BR">
      <body><KeystaticApp /></body>
    </html>
  );
}
