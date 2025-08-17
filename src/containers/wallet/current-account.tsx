import { HStack, Text } from "@chakra-ui/react";
import { useCurrentAccount } from "@mysten/dapp-kit";

export default function CurrentAccount() {
  const account = useCurrentAccount();

  if (!account) {
    return null;
  }

  return (
    <HStack w="1/2" bg="gray.100" p={4} borderRadius="md">
      <Text color="gray.500">{JSON.stringify(account, null, 2)}</Text>
    </HStack>
  );
}
