import { List, Link, Flex } from "@chakra-ui/react";
import { useCurrentAccount, useSuiClientQuery } from "@mysten/dapp-kit";

export default function ObjectsInfo() {
  const account = useCurrentAccount();

  const { data, isPending, error } = useSuiClientQuery(
    "getOwnedObjects",
    {
      owner: account?.address as string,
    },
    {
      enabled: !!account,
    }
  );

  if (!data) {
    return null;
  }

  if (error) {
    return <Flex>Error: {error.message}</Flex>;
  }

  if (isPending || !data) {
    return <Flex>Loading...</Flex>;
  }

  return (
    <List.Root>
      {data.data.map((object, index) => (
        <List.Item key={index}>
          <Link
            href={`https://suiexplorer.com/object/${object.data?.objectId}`}
            color="blue.500"
          >
            {object.data?.objectId}
          </Link>
        </List.Item>
      ))}
    </List.Root>
  );
}
