/**
 * Anbieterangaben für das Impressum (§ 5 DDG, § 18 Abs. 2 MStV) und die
 * Datenschutzerklärung (Verantwortlicher nach Art. 13 DSGVO).
 *
 * Einzige Stelle, an der diese Angaben gepflegt werden. Leere Pflichtfelder
 * werden auf der Impressum-Seite als "wird ergänzt" ausgewiesen; siehe
 * `missingProviderFields`.
 */
export interface Provider {
  /** Name des Anbieters: Firma mit Rechtsformzusatz oder Vor- und Nachname(n) der Betreiber. */
  name: string;
  /** Vertretungsberechtigte Personen mit Vor- und Nachnamen; leer bei einer Einzelperson. */
  representatives: string[];
  /** Ladungsfähige Anschrift (kein Postfach). */
  street: string;
  postalCodeAndCity: string;
  country: string;
  email: string;
  /** Optional, aber empfohlen: zweiter schneller Kontaktweg. */
  phone: string;
  /** Solange `true`, weist das Impressum auf die laufende Gründung hin. */
  inFormation: boolean;
  /** Erst nach der Eintragung ausfüllen. */
  registerCourt: string;
  registerNumber: string;
  /** Umsatzsteuer-Identifikationsnummer nach § 27a UStG, falls vorhanden. */
  vatId: string;
  /** Inhaltlich verantwortliche Person für den Blog (§ 18 Abs. 2 MStV), Vor- und Nachname. */
  contentResponsible: string;
}

export const PROVIDER: Provider = {
  name: "Jan Vosseler, Felipe Sick, Alessandro Winkler",
  representatives: [],
  street: "",
  postalCodeAndCity: "",
  country: "Deutschland",
  email: "",
  phone: "",
  inFormation: true,
  registerCourt: "",
  registerNumber: "",
  vatId: "",
  contentResponsible: "Jan Vosseler, Felipe Sick, Alessandro Winkler",
};

const REQUIRED: Array<[keyof Provider, string]> = [
  ["name", "Name des Anbieters"],
  ["street", "Strasse und Hausnummer"],
  ["postalCodeAndCity", "Postleitzahl und Ort"],
  ["email", "E-Mail-Adresse"],
  ["contentResponsible", "Verantwortliche Person für redaktionelle Inhalte"],
];

/** Labels of the mandatory details that are still empty. */
export function missingProviderFields(provider: Provider = PROVIDER): string[] {
  return REQUIRED.filter(([key]) => !String(provider[key]).trim()).map(([, label]) => label);
}
