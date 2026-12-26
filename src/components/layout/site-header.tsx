import { Container } from "@/components/ui/container";
import { SiteNavigation } from "./site-navigation";
import { Wordmark } from "./wordmark";
import { AskButton } from "./ask-zhaox";
import { MotionToggle } from "./site-motion";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="header-inner">
        <Wordmark />
        <SiteNavigation />
        <MotionToggle />
        <AskButton compact />
      </Container>
    </header>
  );
}
