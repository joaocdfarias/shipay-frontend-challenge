"use client";

import { useState, type SyntheticEvent } from "react";
import { CheckCircle2Icon, CircleAlertIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";

type Option = { id: string; name: string };

interface LeadsFormProps {
  segments: Option[];
  regions: Option[];
  products: Option[];
}

export default function LeadsForm({
  segments,
  regions,
  products,
}: LeadsFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [segmentId, setSegmentId] = useState(segments[0]?.id ?? "");
  const [regionId, setRegionId] = useState(regions[0]?.id ?? "");
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [status, setStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement, SubmitEvent>) {
    event.preventDefault();

    setIsSubmitting(true);
    setIsError(false);
    setStatus("Enviando...");

    const response = await fetch("/api/acme/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, segmentId, regionId, productId }),
    });

    if (!response.ok) {
      setIsError(true);
      setStatus("Erro ao enviar lead.");
      setIsSubmitting(false);
      return;
    }

    setStatus("Lead enviado com sucesso.");
    setName("");
    setEmail("");
    setIsSubmitting(false);
  }

  return (
    <Card className="mx-auto w-full max-w-3xl p-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Cadastro de Leads</h2>

        <Input
          placeholder="Nome"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <Input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Select value={segmentId} onValueChange={setSegmentId}>
            <SelectTrigger>
              <SelectValue placeholder="Segmento" />
            </SelectTrigger>
            <SelectContent>
              {segments.map((segment) => (
                <SelectItem key={segment.id} value={segment.id}>
                  {segment.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={regionId} onValueChange={setRegionId}>
            <SelectTrigger>
              <SelectValue placeholder="Região" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region.id} value={region.id}>
                  {region.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={productId} onValueChange={setProductId}>
            <SelectTrigger>
              <SelectValue placeholder="Produto" />
            </SelectTrigger>
            <SelectContent>
              {products.map((product) => (
                <SelectItem key={product.id} value={product.id}>
                  {product.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          className="mt-2 w-full md:w-auto md:self-end cursor-pointer"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Spinner /> Enviando...
            </span>
          ) : (
            "Cadastrar lead"
          )}
        </Button>

        {status && (
          <Alert className="mt-2">
            {isError ? <CircleAlertIcon /> : <CheckCircle2Icon />}
            <AlertTitle>Status</AlertTitle>
            <AlertDescription>{status}</AlertDescription>
          </Alert>
        )}
      </form>
    </Card>
  );
}