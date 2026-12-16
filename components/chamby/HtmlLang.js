"use client";

import { useEffect } from "react";

// El <html lang> lo pone el layout raíz en inglés; la versión en español lo corrige al cargar.
export default function HtmlLang({ lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
