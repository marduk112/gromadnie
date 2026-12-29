"use client";

import { BRAND } from "@/lib/brand";
import { UI_DEFAULT_LOCALE } from "@/lib/i18n/core";
import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

import common from "@/lib/i18n/messages/common";
import m from "@/lib/i18n/messages/errorPages";

/**
 * The root layout itself threw (OSO-1205), so none of it is here: no header,
 * no stylesheet we can count on, no locale provider. A minimal page in the default language
 * with its own `<html>` and `<body>`, inline styles, and a plain link home: a
 * full load, which is what gets a broken layout back.
 */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);
  return (
    <html lang={UI_DEFAULT_LOCALE}>
      <head>
        <title>{`${common[UI_DEFAULT_LOCALE].somethingWentWrong} | ${BRAND}`}</title>
      </head>
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f3f4f6", color: "#111827" }}>
        <div style={{ maxWidth: 420, margin: "64px auto", padding: 32, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, textAlign: "center" }}>
          <h1 style={{ fontSize: "1.25rem", margin: "0 0 12px" }}>{common[UI_DEFAULT_LOCALE].somethingWentWrong}</h1>
          <p style={{ margin: "0 0 20px", color: "#374151" }}>{m[UI_DEFAULT_LOCALE].errorBody}</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load, not the router of a layout that just failed */}
          <a href="/" style={{ color: "#6e31ff", fontWeight: 600 }}>
            {m[UI_DEFAULT_LOCALE].home}
          </a>
        </div>
      </body>
    </html>
  );
}
