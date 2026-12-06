"use client";
import { useEffect, useRef, useState } from "react";
import { analyse } from "../outils/score.mjs";
import { readPage, publicURL } from "../outils/fetch.mjs";
import samples from "./releves.json";

export default function Audit() {
  const [input, setInput] = useState("");
  const [report, setReport] = useState(null);
  const [source, setSource] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [file, setFile] = useState(null);
  const controller = useRef(null);
  useEffect(() => {
    const url = new URLSearchParams(window.location.search).get("url");
    if (url) {
      try {
        const value = publicURL(url);
        setInput(value);
        const existing = samples.find((s) => s.url === value);
        if (existing) {
          setReport(existing);
          setSource("Relevé enregistré");
        }
      } catch {
        setError("L’adresse du lien est invalide.");
      }
    }
    return () => controller.current?.abort();
  }, []);
  async function run(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setReport(null);
    const stop = new AbortController();
    controller.current = stop;
    const timer = setTimeout(() => stop.abort(), 25000);
    try {
      const url = publicURL(input.trim());
      if (file && file.size > 2_000_000)
        throw new Error("Le fichier doit faire moins de 2 Mo.");
      const page = file
        ? { url, html: await file.text() }
        : await readPage(url, stop.signal);
      setReport(analyse(page.html, page.url));
      setSource(file ? "Fichier HTML importé" : "Lecture en ligne");
    } catch (e) {
      const msg =
        e.name === "AbortError"
          ? "Le site a dépassé le délai de lecture."
          : e.message === "Failed to fetch"
            ? "Le service de lecture est indisponible."
            : e.message;
      setError(
        msg +
          " Vous pouvez enregistrer la page au format HTML dans votre navigateur et l’importer ci-dessous.",
      );
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  }
  const date = report
    ? new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(report.checkedAt))
    : null;
  return (
    <>
      <header className="top">
        <div className="shell top-inner">
          <a href="/imprimerie" className="logo">
            Papier<span className="logo-dot">.</span>
          </a>
          <span className="context">Diagnostic de devis</span>
        </div>
      </header>
      <main className="shell audit-main">
        <div className="audit-title">
          <p className="eyebrow">
            <span className="accent-line" />
            Audit commercial
          </p>
          <h1>
            La page de devis<span>.</span>
          </h1>
          <p>
            Repérez ce que le client peut préciser avant son premier échange
            avec l’atelier.
          </p>
        </div>
        <form onSubmit={run} className="form card audit-form">
          <label>
            URL de la page à analyser
            <input
              type="url"
              required
              placeholder="https://entreprise.tg/contact"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </label>
          <details>
            <summary>Utiliser un fichier HTML enregistré</summary>
            <p>
              Le fichier est analysé dans votre navigateur. L’URL identifie la
              page dans le rapport.
            </p>
            <input
              type="file"
              accept=".htm,.html,text/html"
              aria-label="Importer une page HTML"
              onChange={(e) => setFile(e.target.files[0] || null)}
            />
          </details>
          <button className="primary" disabled={busy} type="submit">
            {busy ? "Lecture en cours…" : "Analyser la page"}
          </button>
          <p className="fine">
            La lecture en ligne transmet l’URL publique au validateur Nu du W3C.
            Utilisez uniquement une adresse publique sans données personnelles.
          </p>
        </form>
        <p role="status" className="error">
          {error}
        </p>
        {report && (
          <section className="audit-result" aria-live="polite">
            <div className="audit-result-head">
              <p className="eyebrow">
                <span className="accent-line" />
                {source} · {date}
              </p>
              <h2>{report.title}</h2>
              <a
                href={report.url}
                target="_blank"
                rel="noreferrer"
                className="source-url"
              >
                {report.url}
              </a>
            </div>
            <div className="score-line">
              <b>
                {report.score}
                <small>/100</small>
              </b>
              <p>
                Couverture du brief d’impression
                <br />
                <strong>
                  {report.criteria.filter((c) => c.found).length} critères
                  repérés sur 5
                </strong>
              </p>
            </div>
            <div className="criteria">
              {report.criteria.map((c) => (
                <article key={c.name}>
                  <div>
                    <h3>{c.name}</h3>
                    <span className={c.found ? "present" : "missing"}>
                      {c.found ? "Repéré" : "À vérifier"}
                    </span>
                  </div>
                  <p>{c.evidence}</p>
                  {!c.found && (
                    <p>
                      <strong>Amélioration proposée.</strong> {c.tip}
                    </p>
                  )}
                </article>
              ))}
            </div>
            <p className="fine">
              Chaque critère vaut 20 points. L’analyse porte sur le HTML reçu
              d’une seule page. Vérifiez les champs affichés après interaction
              ou par JavaScript. Le score indique la couverture du brief
              d’impression. Les conversions, les ventes et les performances de
              chargement demandent d’autres mesures.
            </p>
            <button className="alt print-report" onClick={() => window.print()}>
              Imprimer ou enregistrer en PDF
            </button>
          </section>
        )}
      </main>
    </>
  );
}
