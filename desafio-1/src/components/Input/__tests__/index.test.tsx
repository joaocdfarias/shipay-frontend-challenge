import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Input from "..";

describe("Input", () => {
  it("should render with the specified value", () => {
    render(<Input value="pix" onChange={() => {}} />);
    expect(screen.getByPlaceholderText("Digite algo...")).toHaveValue("pix");
  });

  it("should call onChange with the full value on change event", () => {
    const onChange = vi.fn();

    render(<Input value="" onChange={onChange} />);

    fireEvent.change(screen.getByPlaceholderText("Digite algo..."), {
      target: { value: "abc" },
    });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("abc");
  });
});