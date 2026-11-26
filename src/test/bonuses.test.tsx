import { render, screen } from "@testing-library/react";
import type { FC } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

describe("Bônus da página de vendas", () => {
  it("apresenta Dinheiro com 12 métodos e ganhos publicados nas fontes", () => {
    const Component = Route.options.component as FC;
    render(<Component />);

    expect(screen.getByRole("heading", { name: "Dinheiro" })).toBeInTheDocument();
    expect(screen.getByText("12 métodos para fazer dinheiro, com o ganho publicado nas fontes.")).toBeInTheDocument();
  });

  it("apresenta Códigos e missões com 18 códigos, 91 missões e 28 coisas para não perder", () => {
    const Component = Route.options.component as FC;
    render(<Component />);

    expect(screen.getByRole("heading", { name: "Códigos e missões" })).toBeInTheDocument();
    expect(screen.getByText("18 códigos, checklist de 91 missões e 28 coisas para não perder.")).toBeInTheDocument();
  });
});
