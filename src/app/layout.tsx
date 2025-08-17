import type { Metadata } from "next";
import Providers from "@/containers/providers";

export const metadata: Metadata = {
  title: "SUI - Learn",
  description: "SUI - Learn",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
