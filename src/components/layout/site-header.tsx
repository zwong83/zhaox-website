import { Container } from "@/components/ui/container";
import { SiteNavigation } from "./site-navigation";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Wordmark />
        <SiteNavigation />
      </Container>
    </header>
  );
}
