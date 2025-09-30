// app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Ali Ahmad — Social Feed",
  description: "Simple social media front page demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
