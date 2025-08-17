import { Provider } from "@/components/ui/provider";

export default function ChakraProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider>{children}</Provider>;
}
