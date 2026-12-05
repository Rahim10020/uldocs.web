"use client";

import Link from "next/link";
import { useState } from "react";
import { FOOTER_LINKS } from "@/lib/navigation";
import { ProblemReportDialog } from "./problem-report-dialog";

/** Liens du footer : navigue ou ouvre la modale de signalement. */
export function FooterLinks() {
  const [problemOpen, setProblemOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Liens du pied de page"
        className="flex flex-col items-center gap-3 text-sm text-black-70 sm:flex-row sm:gap-8"
      >
        {FOOTER_LINKS.map((item) =>
          item.type === "problem" ? (
            <button
              key={item.label}
              type="button"
              onClick={() => setProblemOpen(true)}
              className="cursor-pointer transition-colors hover:text-primary"
            >
              {item.label}
            </button>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>
      <ProblemReportDialog
        open={problemOpen}
        onClose={() => setProblemOpen(false)}
      />
    </>
  );
}
