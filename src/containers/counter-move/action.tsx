import { useNetworkVariable } from "@/constants/network-config";
import { Button, VStack, Text } from "@chakra-ui/react";
import { useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { SuiTransactionBlockResponse } from "@mysten/sui/client";
import { Transaction } from "@mysten/sui/transactions";
import { useState } from "react";
import CounterInfo from "./info";

export default function CounterAction() {
  const suiClient = useSuiClient();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const counterPackageId = useNetworkVariable("counter");
  const [_txData, setTxData] = useState<SuiTransactionBlockResponse>();

  const counterObjectId =
    "0xe556e26b22fa3eae05ae911b80813c927cd3763b808370484ab7dba6d0dac8b7";
  // txData?.effects?.created?.[0]?.reference?.objectId;

  function handleCreateCounter() {
    const tx = new Transaction();
    tx.moveCall({
      target: `${counterPackageId}::counter::create`,
      arguments: [],
    });
    signAndExecute(
      {
        transaction: tx,
      },
      {
        onSuccess: async (result) => {
          const data = await suiClient.waitForTransaction({
            digest: result.digest,
            options: {
              showEffects: true,
            },
          });
          setTxData(data);
          console.log(data);
        },
        onError: (error) => {
          console.log(error);
        },
      }
    );
  }

  function executeMoveCall(method: "increment" | "reset") {
    if (!counterObjectId) return;

    const tx = new Transaction();

    if (method === "reset") {
      tx.moveCall({
        arguments: [tx.object(counterObjectId), tx.pure.u64(0)],
        target: `${counterPackageId}::counter::set_value`,
      });
    } else {
      tx.moveCall({
        arguments: [tx.object(counterObjectId)],
        target: `${counterPackageId}::counter::increment`,
      });
    }

    signAndExecute(
      {
        transaction: tx,
      },
      {
        onSuccess: async (result) => {
          const data = await suiClient.waitForTransaction({
            digest: result.digest,
            options: {
              showEffects: true,
            },
          });
          setTxData(data);
          console.log(data);
        },
      }
    );
  }

  return (
    <VStack>
      <Button onClick={handleCreateCounter}>Create Counter</Button>
      <Text color="gray.500">{`Create Counter ObjectId: ${counterObjectId}`}</Text>
      {counterObjectId && <CounterInfo id={counterObjectId} />}

      <Button onClick={() => executeMoveCall("increment")}>
        Incerement Counter
      </Button>
      <Button onClick={() => executeMoveCall("reset")}>Reset Counter</Button>
    </VStack>
  );
}
