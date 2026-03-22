import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import List from "..";

describe("List", () => {
  it("should render items", () => {
    render(
      <List
        data={[
          { id: 1, name: "Pix" },
          { id: 2, name: "Boleto" }
        ]}
      />
    );

    expect(screen.getByText("Pix")).toBeInTheDocument();
    expect(screen.getByText("Boleto")).toBeInTheDocument();
  });

  it("should display a message when empty", () => {
    render(<List data={[]} />);
    expect(screen.getByText("Nenhum item encontrado.")).toBeInTheDocument();
  });
});