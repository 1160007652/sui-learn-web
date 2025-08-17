import { networkConfig } from "@/constants/network-config";
import {
  createListCollection,
  HStack,
  Portal,
  Select,
  Text,
} from "@chakra-ui/react";
import { useSuiClientContext } from "@mysten/dapp-kit";

export default function SwitchNetwork() {
  const suiClientContext = useSuiClientContext();

  const chains = createListCollection({
    items: Object.keys(networkConfig).map((key) => ({
      label: key,
      value: key,
    })),
  });

  return (
    <HStack gap={4}>
      <Text fontSize="sm" color="gray.600">
        当前链: {suiClientContext.network || "未连接"}
      </Text>
      <Select.Root
        collection={chains}
        size="sm"
        width="320px"
        onSelect={({ value }) => {
          suiClientContext.selectNetwork(value);
        }}
      >
        <Select.HiddenSelect />
        <Select.Label>Select framework</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Select framework" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Portal>
          <Select.Positioner>
            <Select.Content>
              {chains.items.map((chain) => (
                <Select.Item item={chain} key={chain.value}>
                  {chain.label}
                  <Select.ItemIndicator />
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Positioner>
        </Portal>
      </Select.Root>
    </HStack>
  );
}
