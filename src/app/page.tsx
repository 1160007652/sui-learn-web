"use client";

import CurrentAccount from "@/containers/wallet/current-account";
import ObjectsInfo from "@/containers/wallet/object-info";
import { Box, HStack, VStack } from "@chakra-ui/react";
import { ConnectButton } from "@mysten/dapp-kit";
import SignMessage from "@/containers/sign-message";
import Faucet from "@/containers/faucet";
import TransactionApi from "@/containers/transaction-api";
import SwitchNetwork from "@/containers/switch-network";
import { CustomContent } from "@/containers/wallet/custome-content";
import { CustomWallets } from "@/containers/wallet/custome-wallets";
import SuiBalance from "@/containers/wallet/sui-balance";
import CounterMove from "@/containers/counter-move";

export default function Home() {
  return (
    <Box minH="100vh" bg="gray.50" p={6}>
      <VStack gap={4}>
        <HStack>
          <ConnectButton />
          <CustomContent />
        </HStack>
        <CustomWallets />
        <SwitchNetwork />
        <SuiBalance />
        <CurrentAccount />
        <ObjectsInfo />
        <Faucet />
        <SignMessage />
        <TransactionApi />
        <CounterMove />
      </VStack>
    </Box>
  );
}
