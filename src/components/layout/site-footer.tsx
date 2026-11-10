import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <Wordmark />
          <span>Full-stack product engineering</span>
        </div>
        <div className="flex gap-5"><Link className="text-link" href="/brand">Brand</Link><Link className="text-link" href="/contact">Contact</Link></div>
      </Container>
    </footer>
  );
}
