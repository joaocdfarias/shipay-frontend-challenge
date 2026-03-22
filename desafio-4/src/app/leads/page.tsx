import { acmeClient } from "@/lib/server/acme-client";
import LeadsForm from "./_components/LeadsForm";

type Option = { id: string; name: string };

export default async function LeadsPage() {
  const [segments, regions, products] = await Promise.all([
    acmeClient.get<Option[]>("/segments"),
    acmeClient.get<Option[]>("/regions"),
    acmeClient.get<Option[]>("/products"),
  ]);

  return (
    <main>
      <LeadsForm segments={segments} regions={regions} products={products} />
    </main>
  );
}