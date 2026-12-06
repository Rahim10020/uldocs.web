"use client";

import Link from "next/link";
import { useState } from "react";
import { FOOTER_LINKS } from "@/lib/navigation";
import { CopyrightReportDialog } from "./copyright-report-dialog";
import { ProblemReportDialog } from "./problem-report-dialog";

const buttonClass = "cursor-pointer transition-colors hover:text-primary";

/** Liens du footer : navigue ou ouvre la modale correspondante. */
export function FooterLinks() {
  const [problemOpen, setProblemOpen] = useState(false);
  const [copyrightOpen, setCopyrightOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Liens du pied de page"
        className="flex flex-col items-center gap-3 text-sm text-black-70 sm:flex-row sm:gap-8"
      >
        {FOOTER_LINKS.map((item) => {
          if (item.type === "problem") {
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setProblemOpen(true)}
                className={buttonClass}
              >
                {item.label}
              </button>
            );
          }

          if (item.type === "copyright") {
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setCopyrightOpen(true)}
                className={buttonClass}
              >
                {item.label}
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <ProblemReportDialog
        open={problemOpen}
        onClose={() => setProblemOpen(false)}
      />
      <CopyrightReportDialog
        open={copyrightOpen}
        onClose={() => setCopyrightOpen(false)}
      />
    </>
  );
}
