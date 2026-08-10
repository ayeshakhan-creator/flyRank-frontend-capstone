import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Navbar from "../components/Navbar";

describe("Navbar component", () => {
  it("renders the navigation", () => {
    render(<Navbar />);

    expect(
      screen.getByRole("navigation")
    ).toBeInTheDocument();
  });
});