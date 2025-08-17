import { Button, List, VStack } from "@chakra-ui/react";
import Image from "next/image";
import {
  useConnectWallet,
  useCurrentWallet,
  useDisconnectWallet,
  useWallets,
} from "@mysten/dapp-kit";

export function CustomWallets() {
  const wallets = useWallets();
  const { mutate: connect } = useConnectWallet();
  const { currentWallet, connectionStatus } = useCurrentWallet();
  const { mutate: disconnect } = useDisconnectWallet();

  return (
    <VStack gap={4}>
      <List.Root style={{ listStyleType: "none", paddingLeft: 0 }} gap={4}>
        {wallets.map((wallet, index) => (
          <List.Item
            key={wallet.name + index}
            display="flex"
            flexDirection="row"
            alignItems="center"
            p={2}
            borderRadius={8}
            bgColor={
              connectionStatus === "connected" &&
              currentWallet.name === wallet.name
                ? "green.500"
                : "white"
            }
          >
            <Image src={wallet.icon} alt={wallet.name} width={20} height={20} />
            <Button
              disabled={
                connectionStatus === "connected" &&
                currentWallet.name === wallet.name
              }
              bgColor="transparent"
              onClick={() => {
                connect(
                  { wallet },
                  {
                    onSuccess: () => console.log("connected"),
                  }
                );
              }}
            >
              Connect to {wallet.name}
            </Button>
          </List.Item>
        ))}
      </List.Root>
      <Button onClick={() => disconnect()}>Disconnect</Button>
    </VStack>
  );
}
