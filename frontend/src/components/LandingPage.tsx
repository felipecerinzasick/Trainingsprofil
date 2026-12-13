import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { AuthUser, PriceCatalog } from "../api/types";
import { FALLBACK_PRICES } from "../utils/billing";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";
import { PricingTiers, type BillingInterval } from "./PricingTiers";

interface LandingPageProps {
  /** Signed-in user, if any: the page then leads to the personal area instead of the check. */
  user?: AuthUser | null;
  /** Someone signed in on this device before but the session expired: lead with login. */
  knownAccount?: boolean;
  onDashboard: () => void;
  onLogin: () => void;
  onEditProfile: () => void;
  onStart: () => void;
  hasDraft: boolean;
  onResume: () => void;
  onAccount: () => void;
  /** Visitor picked Plus on the landing page: sign in / register, then continue to the subscription page. */
  onChoosePlus: () => void;
  /** Opens the privacy / legal page. */
  onLegal: () => void;
  /** Opens the legal notice (Impressum). */
  onImpressum: () => void;
  accountLabel?: string;
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Trainingslogik Startseite">
      <BrandLogo />
    </a>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Dein Coach begleitet dein Trainingsprofil">
      <div className="hero-visual__glow" />
      <img className="hero-visual__coach" src="/dein_coach.png" alt="Dein Coach" />

      <div className="float-card float-card--goal">
        <span className="float-card__icon float-card__icon--lime"><Icon name="flag" size={18} /></span>
        <div><small>Ziel</small><strong>Halbmarathon</strong></div>
        <span className="status-dot" />
      </div>
      <div className="float-card float-card--week">
        <div className="mini-calendar">
          {["M", "D", "M", "D", "F", "S", "S"].map((day, index) => (
            <span key={`${day}-${index}`} className={index === 1 || index === 3 || index === 5 ? "is-active" : ""}>{day}</span>
          ))}
        </div>
        <strong>3 Einheiten passen</strong>
        <small>in diese Woche</small>
      </div>
      <div className="float-card float-card--adapt">
        <span className="float-card__icon float-card__icon--peach"><Icon name="shield" size={18} /></span>
        <div><small>Berücksichtigt</small><strong>Knie sensibel</strong></div>
      </div>
      <div className="hero-visual__badge"><Icon name="spark" size={16} /> persönlich statt pauschal</div>
    </div>
  );
}

export function LandingPage({ user, knownAccount = false, onDashboard, onLogin, onEditProfile, onStart, hasDraft, onResume, onAccount, onChoosePlus, onLegal, onImpressum, accountLabel }: LandingPageProps) {
  const scrollToHow = () => document.getElementById("so-funktionierts")?.scrollIntoView({ behavior: "smooth" });

  // Primary call to action depends on where the visitor is in their journey.
  const primary = user
    ? { label: "Zu meinen Trainingsplänen", action: onDashboard }
    : knownAccount
      ? { label: "Anmelden und Pläne öffnen", action: onLogin }
      : hasDraft
        ? { label: "Trainingsprofil fortsetzen", action: onResume }
        : { label: "Trainingsprofil starten", action: onStart };
  const secondary = user
    ? { label: "Profil bearbeiten", action: onEditProfile }
    : knownAccount
      ? { label: hasDraft ? "Profil fortsetzen" : "Neues Profil starten", action: hasDraft ? onResume : onStart }
      : { label: "So funktioniert’s", action: scrollToHow };
  const compactPrimaryLabel = user ? "Mein Bereich" : knownAccount ? "Anmelden" : hasDraft ? "Profil fortsetzen" : "Profil starten";
  const [prices, setPrices] = useState<PriceCatalog>(FALLBACK_PRICES);
  const [interval, setInterval] = useState<BillingInterval>("month");

  useEffect(() => {
    let cancelled = false;
    api.getPrices()
      .then((catalog) => { if (!cancelled) setPrices(catalog); })
      .catch(() => { /* The pricing sheet values stay as fallback. */ });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="landing" id="top">
      <header className="landing-nav">
        <div className="page-shell landing-nav__inner">
          <Brand />
          <nav aria-label="Hauptnavigation">
            <a href="#fuer-wen">Für wen?</a>
            <a href="#so-funktionierts">So funktioniert’s</a>
            <a href="#preise">Preise</a>
            <a href="#datenschutz">Deine Daten</a>
          </nav>
          <div className="landing-nav__actions">
            {!user && !knownAccount && (
              <button type="button" className="button button--small button--ghost" onClick={onAccount} aria-label={accountLabel ?? "Anmelden"}>
                <Icon name="user" size={16} /> <span>{accountLabel ?? "Anmelden"}</span>
              </button>
            )}
            {user && (
              <button type="button" className="button button--small button--ghost" onClick={onEditProfile} aria-label="Profil bearbeiten">
                <Icon name="edit" size={16} /> <span>Profil</span>
              </button>
            )}
            <button className="button button--small button--dark" onClick={primary.action}>
              {user && <Icon name="user" size={16} />}
              {compactPrimaryLabel}
              <Icon name="arrow-right" size={17} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero page-shell">
          <div className="hero__copy">
            <div className="hero__eyebrow">
              <span /><Icon name="spark" size={16} />
              {user ? `Willkommen zurück${user.firstName ? `, ${user.firstName}` : ""}` : knownAccount ? "Schön, dass du wieder da bist" : "Dein persönlicher Trainings-Check"}
            </div>
            <h1>Dein Plan beginnt mit dir.</h1>
            <p className="hero__lead">
              {user ? (
                <>Deine gespeicherten Trainingspläne und dein Profil warten in deinem Bereich. Dort erstellst du mit einem Klick einen neuen Block oder passt dein Profil an.</>
              ) : knownAccount ? (
                <>Melde dich an, um deine gespeicherten Trainingspläne zu öffnen und neue Blöcke zu erstellen. Dein Profil ist in deinem Konto hinterlegt.</>
              ) : (
                <>
                  Mit deinen Zielen, deinem Alltag und deinen Möglichkeiten.
                  <br />
                  Erzähl uns, was du erreichen möchtest, wie du trainierst, welche Ausstattung dir zur Verfügung steht und was wir berücksichtigen sollten. Daraus entsteht die Grundlage für deinen Trainingsplan.
                </>
              )}
            </p>
            <div className="hero__actions">
              <button className="button button--primary button--large" onClick={primary.action}>
                {primary.label}
                <Icon name="arrow-right" size={20} />
              </button>
              <button className="button button--ghost button--large" onClick={secondary.action}>
                {secondary.label}
              </button>
            </div>
            <div className="hero__meta">
              {user || knownAccount ? (
                <>
                  <span><Icon name="save" size={17} /> Profil und Pläne im Konto</span>
                  <span><Icon name="edit" size={17} /> Profil jederzeit anpassbar</span>
                  <span><Icon name="spark" size={17} /> neuer Block in Sekunden</span>
                </>
              ) : (
                <>
                  <span><Icon name="clock" size={17} /> etwa 6–8 Minuten</span>
                  <span><Icon name="save" size={17} /> Profil und Pläne im Konto</span>
                  <span><Icon name="shield" size={17} /> jederzeit anpassbar</span>
                </>
              )}
            </div>
          </div>
          <HeroVisual />
        </section>

        <section className="trust-strip">
          <div className="page-shell trust-strip__inner">
            <p>Ein Trainingsprofil für echte Menschen und echte Ziele</p>
            <div>
              <span><Icon name="run" size={19} /> Ausdauer</span>
              <span><Icon name="dumbbell" size={19} /> Kraft</span>
              <span><Icon name="mobility" size={19} /> Beweglichkeit</span>
              <span><Icon name="heart" size={19} /> Gesundheit</span>
            </div>
          </div>
        </section>

        <section className="audience-section page-shell" id="fuer-wen">
          <div className="split-heading">
            <div>
              <span className="eyebrow">Ein Profil, viele Wege</span>
              <h2>Trainieren, wie es zu deinem Ziel und Alltag passt.</h2>
            </div>
            <p>
              Nicht jeder braucht denselben Plan. Der Trainings-Check erfasst Ziel, Erfahrung, Belastbarkeit, Zeitfenster und Ausstattung, damit daraus ein sinnvoller Trainingsblock entstehen kann.
            </p>
          </div>

          <div className="audience-grid">
            <article className="audience-card audience-card--runner">
              <div className="audience-card__top">
                <span className="audience-card__icon"><Icon name="run" size={28} /></span>
                <span className="audience-card__tag">Auf ein Ziel hintrainieren</span>
              </div>
              <h3>Dein nächstes Ausdauerziel</h3>
              <p>Ob erster Lauf, Marathon oder Trailrun: Dein Plan verbindet Ausdauertraining, Kraft und Erholung so, dass er zu deinem aktuellen Niveau und deinem Alltag passt.</p>
              <ul>
                <li><Icon name="check" size={15} /> Ziel, Distanz und Zieldatum</li>
                <li><Icon name="check" size={15} /> aktueller Wochenumfang</li>
                <li><Icon name="check" size={15} /> verfügbare Trainingstage</li>
              </ul>
            </article>

            <article className="audience-card audience-card--tri">
              <div className="audience-card__top">
                <span className="audience-card__icon"><Icon name="triathlon" size={28} /></span>
                <span className="audience-card__tag">Vielseitig trainieren</span>
              </div>
              <h3>Mehrere Sportarten, ein Plan</h3>
              <p>Schwimmen, Radfahren, Laufen und Krafttraining werden so kombiniert, dass Belastung, Fortschritt und Regeneration sinnvoll aufeinander abgestimmt sind.</p>
              <ul>
                <li><Icon name="check" size={15} /> Sportarten und Erfahrung</li>
                <li><Icon name="check" size={15} /> Zugang zu Trainingsorten und Equipment</li>
                <li><Icon name="check" size={15} /> Zeitfenster und persönliche Präferenzen</li>
              </ul>
            </article>

            <article className="audience-card audience-card--healthy">
              <div className="audience-card__top">
                <span className="audience-card__icon"><Icon name="heart" size={28} /></span>
                <span className="audience-card__tag">Gesundheit und Alltag</span>
              </div>
              <h3>Stark, beweglich und belastbar bleiben</h3>
              <p>Für alle, die Kraft, Gleichgewicht und Beweglichkeit erhalten oder verbessern möchten – unabhängig von Alter, Erfahrung oder Ausgangsniveau.</p>
              <ul>
                <li><Icon name="check" size={15} /> aktueller Trainingsstand und Belastbarkeit</li>
                <li><Icon name="check" size={15} /> Beschwerden und Einschränkungen</li>
                <li><Icon name="check" size={15} /> sichere und individuell skalierbare Einheiten</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="how-section" id="so-funktionierts">
          <div className="page-shell">
            <div className="center-heading">
              <span className="eyebrow">Einfach und verständlich</span>
              <h2>Sieben kurze Schritte. Keine Fachbegriffe nötig.</h2>
              <p>Du siehst jederzeit, wo du bist, kannst zurückspringen und dein Profil später weiterbearbeiten.</p>
            </div>

            <div className="process-grid">
              <article>
                <span className="process-number">01</span>
                <div className="process-icon"><Icon name="target" size={25} /></div>
                <h3>Du beschreibst dein Ziel</h3>
                <p>Gesund bleiben, stärker werden, Ausdauer verbessern oder gezielt auf einen Wettkampf hinarbeiten.</p>
              </article>
              <article>
                <span className="process-number">02</span>
                <div className="process-icon"><Icon name="calendar" size={25} /></div>
                <h3>Wir verstehen deinen Alltag</h3>
                <p>Trainingstage, verfügbare Zeit, Erfahrung, Orte und vorhandenes Equipment werden realistisch erfasst.</p>
              </article>
              <article>
                <span className="process-number">03</span>
                <div className="process-icon"><Icon name="shield" size={25} /></div>
                <h3>Dein Körper wird berücksichtigt</h3>
                <p>Beschwerden, sensible Bereiche und Übungen, die du vermeiden möchtest, werden strukturiert hinterlegt.</p>
              </article>
              <article>
                <span className="process-number">04</span>
                <div className="process-icon"><Icon name="spark" size={25} /></div>
                <h3>Das Profil ist planbereit</h3>
                <p>Die Angaben werden in einer klaren Datenstruktur zusammengefasst und können an die Planlogik übergeben werden.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="equipment-showcase page-shell">
          <div className="equipment-showcase__copy">
            <span className="eyebrow">Nur Übungen, die möglich sind</span>
            <h2>Vom Wohnzimmer bis zum voll ausgestatteten Studio.</h2>
            <p>
              Wähle zuerst eine einfache Ausstattung und passe sie bei Bedarf im Detail an. So muss niemand eine endlose Geräteliste durchsuchen – und trotzdem gehen keine wichtigen Informationen verloren.
            </p>
            <div className="feature-list">
              <span><Icon name="check-circle" size={20} /> Schnellauswahl für typische Setups</span>
              <span><Icon name="check-circle" size={20} /> 92 Geräte aus der Übungsdatenbank</span>
              <span><Icon name="check-circle" size={20} /> durchsuchbare Detailauswahl</span>
            </div>
          </div>
          <div className="equipment-demo" aria-hidden="true">
            <div className="equipment-demo__header">
              <div><small>Deine Ausstattung</small><strong>Home-Gym</strong></div>
              <span>6 ausgewählt</span>
            </div>
            <div className="equipment-demo__chips">
              <span><Icon name="dumbbell" size={17} /> Kurzhanteln <Icon name="check" size={13} /></span>
              <span><Icon name="check" size={17} /> Kettlebell <Icon name="check" size={13} /></span>
              <span><Icon name="check" size={17} /> Trainingsbank <Icon name="check" size={13} /></span>
              <span><Icon name="check" size={17} /> Klimmzugstange <Icon name="check" size={13} /></span>
              <span><Icon name="check" size={17} /> Widerstandsband <Icon name="check" size={13} /></span>
              <span className="is-muted"><Icon name="plus" size={16} /> Gerät hinzufügen</span>
            </div>
            <div className="equipment-demo__result">
              <span className="result-orb"><Icon name="spark" size={24} /></span>
              <div><strong>436 passende Übungen</strong><small>könnten mit diesem Setup gefiltert werden</small></div>
            </div>
          </div>
        </section>

        <section className="pricing-section" id="preise">
          <div className="page-shell">
            <div className="center-heading">
              <span className="eyebrow">Preise</span>
              <h2>Erst ausprobieren, dann entscheiden.</h2>
              <p>Der Trainings-Check und die ersten zwei Wochen jedes Plans sind kostenlos. Danach wählst du, ob du alle Pläne mit Plus öffnest oder nur einen einzelnen Trainingsblock kaufst.</p>
            </div>
            <PricingTiers
              prices={prices}
              interval={interval}
              onIntervalChange={setInterval}
              onFree={user ? onDashboard : knownAccount ? onLogin : hasDraft ? onResume : onStart}
              freeLabel={user ? "Zu meinen Plänen" : knownAccount ? "Anmelden" : hasDraft ? "Profil fortsetzen" : "Kostenlos starten"}
              onPlus={onChoosePlus}
              plusLabel="Plus wählen"
              singleHint="Nach dem Trainings-Check direkt im Plan freischaltbar."
            />
            <p className="pricing-footnote">Preise inkl. MwSt. Zahlung sicher über Stripe. Plus ist monatlich bzw. jährlich kündbar; der Einzelkauf bleibt dauerhaft in deinem Konto.</p>
          </div>
        </section>

        <section className="privacy-section" id="datenschutz">
          <div className="page-shell privacy-card">
            <div className="privacy-card__icon"><Icon name="lock" size={30} /></div>
            <div className="privacy-card__copy">
              <span className="eyebrow">Deine Daten</span>
              <h2>Gespeichert wird nur, was für dein Konto und deine Pläne nötig ist.</h2>
              <p>
                Kontoangaben, dein Trainingsprofil und deine Trainingspläne liegen in der angebundenen Datenbank. Keine Weitergabe zu Werbezwecken, keine Analyse-Dienste. Zahlungen laufen über Stripe; Kartendaten sehen wir nie.
              </p>
              <button type="button" className="button button--soft privacy-card__link" onClick={onLegal}>
                Datenschutz &amp; rechtliche Hinweise lesen <Icon name="arrow-right" size={17} />
              </button>
            </div>
            <div className="privacy-points">
              <span><Icon name="check" size={16} /> serverseitig gespeichert</span>
              <span><Icon name="check" size={16} /> exportierbar</span>
              <span><Icon name="check" size={16} /> löschbar auf Anfrage</span>
              <span><Icon name="check" size={16} /> keine medizinische Diagnose</span>
            </div>
          </div>
        </section>

        <section className="final-cta page-shell">
          <div className="final-cta__content">
            <span className="eyebrow">{user || knownAccount ? "Weiter geht’s" : "Bereit?"}</span>
            <h2>Ein guter Trainingsplan kennt zuerst den Menschen dahinter.</h2>
            <p>
              {user || knownAccount
                ? "Deine Pläne und dein Profil sind gespeichert. Öffne deinen Bereich und erstelle deinen nächsten Block."
                : "Starte deinen Trainings-Check und lege die Grundlage für einen Plan, den du auch wirklich umsetzen kannst."}
            </p>
            <button className="button button--primary button--large" onClick={primary.action}>
              {user ? "Zu meinen Trainingsplänen" : knownAccount ? "Anmelden" : hasDraft ? "Profil fortsetzen" : "Trainingsprofil starten"}
              <Icon name="arrow-right" size={20} />
            </button>
          </div>
          <div className="final-cta__orbit" aria-hidden="true"><span /><span /><span /></div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="page-shell landing-footer__inner">
          <Brand />
          <p>Trainingslogik speichert Konto, Profil und Pläne zur Bereitstellung des Dienstes. Trainingshinweise sind allgemeine Empfehlungen und keine medizinische Beratung.</p>
          <div>
            <a href="/blog/">Blog</a>
            <a href="#preise">Preise</a>
            <button type="button" onClick={onImpressum}>Impressum</button>
            <button type="button" onClick={onLegal}>Datenschutz</button>
            <button type="button" onClick={onLegal}>Rechtliche Hinweise</button>
            <a href="#top">Nach oben</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
