import "./globals.css";

export const metadata = {
  title: "Dockerfile Lessons for Beginners",
  description: "A gentle learning app for Dockerfile instructions."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
