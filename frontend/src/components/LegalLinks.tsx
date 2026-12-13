interface LegalLinksProps {
  onImpressum: () => void;
  onLegal: () => void;
  /** `footer` renders a full-width page footer, `inline` only the two links. */
  variant?: "footer" | "inline";
}

/** "Impressum" and "Datenschutz" links; present on every view so the legal notice is always one click away. */
export function LegalLinks({ onImpressum, onLegal, variant = "footer" }: LegalLinksProps) {
  const links = (
    <nav className="legal-links" aria-label="Rechtliches">
      <button type="button" onClick={onImpressum}>Impressum</button>
      <button type="button" onClick={onLegal}>Datenschutz</button>
    </nav>
  );
  if (variant === "inline") return links;
  return <footer className="legal-links-footer page-shell">{links}</footer>;
}
