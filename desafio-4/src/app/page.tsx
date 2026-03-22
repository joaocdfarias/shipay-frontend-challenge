import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Link href="/leads" className="text-blue-500 underline">
        Ir para Leads
      </Link>
    </main>
  );
}
