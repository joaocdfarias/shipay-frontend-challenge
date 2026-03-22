import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import useTextFilter from "../use-text-filter";

type Item = { id: number; name: string };

const items: Item[] = [
  { id: 1, name: "Pix" },
  { id: 2, name: "Boleto" },
  { id: 3, name: "Cartão de Crédito" }
];

const getText = (item: Item) => item.name;

describe("useTextFilter", () => {
  it("should return all items when query is empty", () => {
    const { result } = renderHook(() => useTextFilter(items, "", getText));
    expect(result.current).toEqual(items);
  });
  
  it("should filter ignoring case and whitespace", () => {
    const { result } = renderHook(() => useTextFilter(items, "  pIx  ", getText));
    expect(result.current).toEqual([{ id: 1, name: "Pix" }]);
  });

  it("should return empty array when no matches found", () => {
    const { result } = renderHook(() => useTextFilter(items, "xyz", getText));
    expect(result.current).toEqual([]);
  });
});