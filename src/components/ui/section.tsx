import type { ComponentPropsWithoutRef } from "react";
import { Container } from "./container";

export function Section({ children, ...props }: ComponentPropsWithoutRef<"section">) {
  return (
    <section {...props}>
      <Container>{children}</Container>
    </section>
  );
}
