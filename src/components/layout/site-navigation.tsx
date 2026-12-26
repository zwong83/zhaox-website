"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/expertise", label: "Expertise" },
  { href: "/writing", label: "Writing" },
  { href: "/lab", label: "Lab" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact", emphasized: true },
];

export function SiteNavigation() {
  const pathname = usePathname();

  return <NavigationDisclosure key={pathname} pathname={pathname} />;
}

function NavigationDisclosure({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <div className="navigation" onKeyDown={handleKeyDown}>
      <button
        type="button"
        className="nav-toggle"
        ref={toggle}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => setOpen(!open)}
      >
        <span>Menu</span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d={open ? "m4 4 8 8m0-8-8 8" : "M2.5 5h11m-11 6h11"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <nav id="site-navigation" className="site-nav" aria-label="Main" data-open={open}>
        <ul>
          {links.map(({ href, label, emphasized }) => {
            const isCurrentPage = pathname === href;
            const isCurrentSection = href !== "/" && pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={emphasized ? "nav-link nav-link--emphasized" : "nav-link"}
                  aria-current={isCurrentPage ? "page" : isCurrentSection ? "location" : undefined}
                  onClick={() => {
                    if (open && isCurrentPage) toggle.current?.focus();
                    setOpen(false);
                  }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
