import { Button, VStack, Flex, Spinner } from "@chakra-ui/react";
import { useSignPersonalMessage } from "@mysten/dapp-kit";

export default function SignMessage() {
  const {
    mutate: signPersonalMessage,
    data,
    isPending,
    error,
  } = useSignPersonalMessage();
  async function performTransaction() {
    await signPersonalMessage({
      message: new TextEncoder().encode("Test Message"),
    });
  }

  if (error) {
    return <Flex>Error: {error.message}</Flex>;
  }

  return (
    <VStack w="1/2" bg="gray.100" p={4}>
      <Button disabled={isPending} onClick={performTransaction}>
        {isPending && <Spinner size="sm" />}
        SignMessage
      </Button>
      <Flex color="gray.500" whiteSpace="pre-wrap" wordBreak="break-all">
        {JSON.stringify(data, null, 2)}
      </Flex>
    </VStack>
  );
}
