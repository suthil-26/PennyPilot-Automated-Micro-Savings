import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import Navbar from "../components/layout/Navbar";

test("T6 - Privileged button appears when isAdmin is true", () => {
  render(
    <Navbar isAdmin={true} />
  );

  expect(
    screen.getByText(/admin/i)
  ).toBeInTheDocument();
});