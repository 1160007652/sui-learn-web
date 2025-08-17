import { VStack } from "@chakra-ui/react";
import { useSuiClientQuery } from "@mysten/dapp-kit";

export default function CounterInfo({ id }: { id: string }) {
  const { data } = useSuiClientQuery("getObject", {
    id,
    options: {
      showContent: true,
      showOwner: true,
    },
  });

  if (!data?.data) return <div>Not found</div>;
  return <VStack color="gray.500">{JSON.stringify(data, null, 2)}</VStack>;
}
