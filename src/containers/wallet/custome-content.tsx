import { Button } from "@chakra-ui/react";
import { ConnectModal, useCurrentAccount } from "@mysten/dapp-kit";
import { useState } from "react";

export function CustomContent() {
  const currentAccount = useCurrentAccount();
  const [open, setOpen] = useState(false);

  return (
    <ConnectModal
      trigger={
        <Button disabled={!!currentAccount}>
          {currentAccount ? "Connected" : "Connect"}
        </Button>
      }
      open={open}
      onOpenChange={(isOpen) => setOpen(isOpen)}
    />
  );
}
