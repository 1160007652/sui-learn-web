import { Button, Flex, HStack, Text } from "@chakra-ui/react";
import {
  useCurrentAccount,
  useSuiClient,
  useSuiClientQueries,
} from "@mysten/dapp-kit";

export default function SuiBalance() {
  const account = useCurrentAccount();
  const suiCLient = useSuiClient();

  const { data, isPending, isError } = useSuiClientQueries({
    queries: [
      {
        method: "getBalance",
        params: {
          owner: account?.address as string,
          coinType: "0x2::sui::SUI",
        },
        enabled: !!account,
      },
      {
        method: "queryTransactionBlocks",
        params: {
          filter: {
            FromAddress: account?.address as string,
          },
        },
        enabled: !!account,
      },
    ],
    combine: (result) => {
      return {
        data: result.map((res) => res.data),
        isSuccess: result.every((res) => res.isSuccess),
        isPending: result.some((res) => res.isPending),
        isError: result.some((res) => res.isError),
      };
    },
  });

  if (isPending) {
    return <Flex>Loading...</Flex>;
  }

  if (isError) {
    return <Flex>Fetching Error</Flex>;
  }

  return (
    <HStack w="1/2" bg="gray.100" p={4} borderRadius="md">
      <Button
        onClick={async () => {
          const coins = await suiCLient.getCoins({
            owner: account?.address as string,
            coinType: "0x2::sui::SUI",
          });
          console.log(coins);
          const balance = await suiCLient.getBalance({
            owner: account?.address as string,
            coinType: "0x2::sui::SUI",
          });
          console.log(balance);
        }}
      >
        Get Balance by Sui Client
      </Button>
      <Text color="gray.500">{JSON.stringify(data, null, 2)}</Text>
    </HStack>
  );
}
