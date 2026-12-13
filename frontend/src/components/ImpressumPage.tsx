import { useEffect } from "react";
import type { AuthUser } from "../api/types";
import { missingProviderFields, PROVIDER } from "../legal/provider";
import { AppHeader } from "./AppHeader";
import { Icon } from "./Icon";

interface ImpressumPageProps {
  user?: AuthUser | null;
  onHome: () => void;
  onLegal: () => void;
  onDashboard?: () => void;
  onBilling?: () => void;
  onLogout?: () => void;
}

/** Legal notice (Anbieterkennzeichnung) according to § 5 DDG and § 18 (2) MStV. */
export function ImpressumPage({ user, onHome, onLegal, onDashboard, onBilling, onLogout }: ImpressumPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const provider = PROVIDER;
  const missing = missingProviderFields(provider);
  const address = [provider.street, provider.postalCodeAndCity, provider.country].filter((line) => line.trim());
  const registered = Boolean(provider.registerCourt.trim() && provider.registerNumber.trim());

  return (
    <div className="legal-page">
      <AppHeader user={user} onHome={onHome} onDashboard={user ? onDashboard : undefined} onBilling={user ? onBilling : undefined} onLogout={user ? onLogout : undefined} />
      <main className="legal-main page-shell">
        <header className="legal-hero">
          <button type="button" className="text-button" onClick={onHome}><Icon name="arrow-left" size={17} /> Zur Startseite</button>
          <span className="eyebrow"><Icon name="info" size={16} /> Anbieterkennzeichnung</span>
          <h1>Impressum</h1>
          <p>Angaben gemäss § 5 Digitale-Dienste-Gesetz (DDG) zum Anbieter von trainingslogik.de.</p>
        </header>

        <div className="legal-content legal-content--single">
          <section className="legal-section" id="anbieter">
            <h2>Anbieter</h2>
            {missing.length > 0 && (
              <div className="legal-callout">
                <Icon name="info" size={19} />
                <p>Diese Angaben werden gerade ergänzt: {missing.join(", ")}.</p>
              </div>
            )}
            {(provider.name || address.length > 1) && (
              <address className="legal-address">
                {provider.name && <strong>{provider.name}</strong>}
                {address.map((line) => <span key={line}>{line}</span>)}
              </address>
            )}
            {provider.representatives.length > 0 && (
              <p><strong>Vertreten durch:</strong> {provider.representatives.join(", ")}</p>
            )}
          </section>

          {provider.inFormation && (
            <section className="legal-section" id="gruendung">
              <h2>Unternehmen in Gründung</h2>
              <p>Das Unternehmen hinter Trainingslogik befindet sich in Gründung. Eine Eintragung in das Handelsregister ist noch nicht erfolgt; Rechtsform, Registergericht und Registernummer werden nach der Eintragung an dieser Stelle ergänzt.</p>
              <p>Bis dahin wird der Dienst von den oben genannten Personen betrieben und verantwortet.</p>
            </section>
          )}

          <section className="legal-section" id="kontakt">
            <h2>Kontakt</h2>
            {provider.email
              ? <p><strong>E-Mail:</strong> <a href={`mailto:${provider.email}`}>{provider.email}</a></p>
              : <p>Die Kontaktadresse wird gerade ergänzt.</p>}
            {provider.phone && <p><strong>Telefon:</strong> <a href={`tel:${provider.phone.replace(/[^+\d]/g, "")}`}>{provider.phone}</a></p>}
          </section>

          {(registered || provider.vatId) && (
            <section className="legal-section" id="register">
              <h2>Register und Umsatzsteuer</h2>
              {registered && <p><strong>Registereintrag:</strong> {provider.registerCourt}, {provider.registerNumber}</p>}
              {provider.vatId && <p><strong>Umsatzsteuer-Identifikationsnummer nach § 27a UStG:</strong> {provider.vatId}</p>}
            </section>
          )}

          <section className="legal-section" id="redaktion">
            <h2>Redaktionell verantwortlich</h2>
            <p>Verantwortlich für die redaktionellen Inhalte des Blogs nach § 18 Abs. 2 Medienstaatsvertrag (MStV):</p>
            {provider.contentResponsible
              ? (
                <address className="legal-address">
                  <strong>{provider.contentResponsible}</strong>
                  {address.map((line) => <span key={line}>{line}</span>)}
                </address>
              )
              : <p>Diese Angabe wird gerade ergänzt.</p>}
          </section>

          <section className="legal-section" id="streitbeilegung">
            <h2>Verbraucherstreitbeilegung</h2>
            <p>Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
          </section>

          <section className="legal-section" id="weiteres">
            <h2>Datenschutz und Gesundheitshinweis</h2>
            <p>Welche Daten gespeichert werden, wie Preise und Zahlung funktionieren und welche Grenzen automatisch erstellte Trainingspläne haben, steht unter Datenschutz &amp; Rechtliches.</p>
            <button type="button" className="button button--soft" onClick={onLegal}>
              Datenschutz &amp; Rechtliches lesen <Icon name="arrow-right" size={17} />
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
