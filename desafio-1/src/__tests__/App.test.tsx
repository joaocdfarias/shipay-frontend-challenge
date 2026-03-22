import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "../App";

vi.mock("../data.js", () => ({
  initialItems: [
    { id: 1, name: "Pix" },
    { id: 2, name: "Boleto" },
    { id: 3, name: "Cartão de Crédito" },
  ],
}));

vi.mock("../hooks/use-debounce", () => ({
  default: (value: string) => value,
}));

describe("App integration", () => {
  it("should render the initial items", () => {
    render(<App />);

    expect(screen.getByText("Pix")).toBeInTheDocument();
    expect(screen.getByText("Boleto")).toBeInTheDocument();
    expect(screen.getByText("Cartão de Crédito")).toBeInTheDocument();
  });

  it("should filter items case-insensitively", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("Digite algo...");
    await user.type(input, "pIx");

    expect(screen.getByText("Pix")).toBeInTheDocument();
    expect(screen.queryByText("Boleto")).not.toBeInTheDocument();
    expect(screen.queryByText("Cartão de Crédito")).not.toBeInTheDocument();
  });

  it("should show empty state when no items match", async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByPlaceholderText("Digite algo...");
    await user.type(input, "nao-existe");

    expect(screen.getByText("Nenhum item encontrado.")).toBeInTheDocument();
  });
});