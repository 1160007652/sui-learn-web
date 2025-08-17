import { VStack } from "@chakra-ui/react";
import CounterAction from "./action";
import CounterInfo from "./info";
import { useNetworkVariable } from "@/constants/network-config";

export default function CounterMove() {
  const counterPackageId = useNetworkVariable("counter");

  return (
    <VStack>
      <CounterInfo id={counterPackageId} />
      <CounterAction />
    </VStack>
  );
}
