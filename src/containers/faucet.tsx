import { networkConfig } from "@/constants/network-config";
import { Button, HStack } from "@chakra-ui/react";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { requestSuiFromFaucetV2 } from "@mysten/sui/faucet";

export default function Faucet() {
  const account = useCurrentAccount();
  function handleFaucet(rpcUrl: string) {
    return async () => {
      const data = await requestSuiFromFaucetV2({
        host: rpcUrl,
        recipient: account?.address as string,
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log(data);
    };
  }

  return (
    <HStack>
      {Object.keys(networkConfig)
        .filter((key) => key !== "mainnet")
        .map((key) => (
          <Button
            key={key}
            onClick={handleFaucet(
              networkConfig[key as keyof typeof networkConfig].url
            )}
            style={{ textTransform: "capitalize" }}
          >
            {`${key} Faucet`}
          </Button>
        ))}
    </HStack>
  );
}
