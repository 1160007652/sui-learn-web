import { Button, HStack } from "@chakra-ui/react";
import {
  useSignTransaction,
  useSignAndExecuteTransaction,
} from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";

export default function TransactionApi() {
  const { mutate: sign } = useSignTransaction();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  async function handleSignAndExecute() {
    const transaction = new Transaction();

    const suiCoin = transaction.splitCoins(transaction.gas, [1000000]);
    console.log(suiCoin);

    const result = await signAndExecute({ transaction });
    console.log(result);
  }

  async function handleSign() {
    const transaction = new Transaction();
    const result = await sign({ transaction });

    console.log(result);
  }

  return (
    <HStack>
      <Button onClick={handleSign}>Sign Transaction</Button>
      <Button onClick={handleSignAndExecute}>
        Sign And Execute Transaction
      </Button>
    </HStack>
  );
}
