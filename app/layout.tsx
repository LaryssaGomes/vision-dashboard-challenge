import "./globals.css";

export const metadata = {
  title: "Customer Conversion Dashboard — Vision Challenge",
  description:
    "Practical challenge: a small dashboard built on top of JSONPlaceholder's mock API.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
