"use client";

import { Toaster } from "@/components/ui/toaster";
import QueryProvider from "./query-provider";
import WalletProvider from "./wallet-provider";
import ChakraProvider from "./chakra-provider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <ChakraProvider>
        <WalletProvider>
          {children}
          <Toaster />
        </WalletProvider>
      </ChakraProvider>
    </QueryProvider>
  );
}
