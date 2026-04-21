import Link from "next/link";
import { site } from "@/lib/data";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 9h3V5h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V9.5A.5.5 0 0 1 14.5 9H14z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0a0c0f] border-t border-divider/60">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl tracking-tight text-foreground">
              Example <span className="text-accent">Mountain</span> Rentals
            </p>
            <p className="mt-3 max-w-sm text-sm italic text-muted">
              {site.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-divider text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-divider text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Visit
            </p>
            <ul className="mt-5 space-y-3 text-sm text-foreground/80">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/cabins" className="hover:text-accent transition-colors">
                  Cabins
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Book Direct
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Contact
            </p>
            <ul className="mt-5 space-y-3 text-sm text-foreground/80">
              <li>
                <a href={site.phoneHref} className="hover:text-accent transition-colors">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-accent transition-colors break-all">
                  {site.email}
                </a>
              </li>
              <li className="text-muted">{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-divider/60 pt-6 text-xs text-muted md:flex-row md:items-center">
          <p>© 2026 Example Mountain Rentals. All rights reserved.</p>
          <p>Website by Nexaly Digital</p>
        </div>
      </div>
    </footer>
  );
}
