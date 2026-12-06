"use client";

import { useRef, useState } from "react";
import { products } from "./catalog";

const prettyNumber = (n) => Number(n).toLocaleString("fr-FR");
const localDate = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
const printDate = (date) =>
  date
    ? new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(date + "T12:00:00"))
    : "À convenir";

function PaperSample({ kind, size, quantity }) {
  const product = products[kind];
  return (
    <div className={"sample " + product.color} aria-hidden="true">
      <div className="sample-grid" />
      <div className="sheet-back" />
      <div className="sheet">
        <div className="sample-top">
          <span>Studio Papier</span>
          <span>Échantillon</span>
        </div>
        <div className="art">
          <i />
          <i />
          <i />
        </div>
        <div className="sample-name">
          {product.name}
          <b>.</b>
        </div>
        <div className="sample-bottom">
          <span>{size === "À conseiller" ? "Sur mesure" : size}</span>
          <span>{quantity ? prettyNumber(quantity) : "—"} ex.</span>
        </div>
      </div>
      <div className="swatch">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export default function QuoteStudio({ studio }) {
  const first = studio?.product || "flyers";
  const [kind, setKind] = useState(first);
  const [size, setSize] = useState(products[first].sizes[0]);
  const [finish, setFinish] = useState(products[first].options[0]);
  const [quantity, setQuantity] = useState(
    String(studio?.quantity || products[first].quantity),
  );
  const [date, setDate] = useState("");
  const [note, setNote] = useState(studio?.note || "");
  const [extra, setExtra] = useState(first === "brochures" ? "16" : "50");
  const [copyStatus, setCopyStatus] = useState("");
  const [minDate, setMinDate] = useState("");
  const [show, setShow] = useState(false);
  const dialog = useRef(null);
  const text = useRef(null);
  const openButton = useRef(null);
  const product = products[kind];
  const place = studio?.place || "Lomé";
  const quantityLabel = quantity ? prettyNumber(quantity) : "—";
  const extraLabel =
    kind === "carnets" ? "Liasses par carnet" : "Nombre de pages";
  const hasExtra = kind === "carnets" || kind === "brochures";
  const message = [
    `Bonjour${studio ? " " + studio.name : ""},`,
    `je souhaite un devis pour ${quantityLabel} ${product.unit}.`,
    `Format : ${size}.`,
    `${product.finish} : ${finish}.`,
    ...(hasExtra ? [`${extraLabel} : ${extra}.`] : []),
    `Date souhaitée : ${printDate(date)}.`,
    ...(note.trim() ? [`Précisions : ${note.trim()}`] : []),
    "Pouvez-vous me confirmer le tarif et le délai ? Merci.",
  ].join("\n");
  function changeProduct(key) {
    const next = products[key];
    setKind(key);
    setSize(next.sizes[0]);
    setFinish(next.options[0]);
    setQuantity(String(next.quantity));
    setExtra(key === "brochures" ? "16" : "50");
    setNote("");
  }
  function preview(event) {
    event.preventDefault();
    const today = localDate(new Date());
    if (date && date < today) {
      setMinDate(today);
      const field = event.currentTarget.elements.date;
      field.min = today;
      field.reportValidity();
      return;
    }
    setCopyStatus("");
    setShow(true);
    dialog.current.showModal();
  }
  function close() {
    dialog.current.close();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Message copié.");
    } catch {
      text.current.focus();
      text.current.select();
      setCopyStatus("Le message est sélectionné. Utilisez la commande Copier.");
    }
  }
  return (
    <>
      <header className="top">
        <div className="shell top-inner">
          <a href="/imprimerie" className="logo" aria-label="Papier, accueil">
            <span className="mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Papier<span className="logo-dot">.</span>
          </a>
          <span className="context">
            Prototype indépendant <b> / </b> {place}
          </span>
        </div>
      </header>
      <main className="shell">
        <section className="intro">
          <div className="intro-copy">
            <p className="eyebrow">
              <span className="accent-line" />
              {studio
                ? "Proposition pour " + studio.name
                : "Devis d’imprimerie"}
            </p>
            <h1>
              Votre demande
              <br />
              sur <em>papier.</em>
            </h1>
            <p className="lead">
              Choisissez un support, indiquez le tirage et préparez un message
              que l’atelier pourra chiffrer.
            </p>
            <a className="primary start" href="#configurateur">
              Préparer ma demande
            </a>
          </div>
          <PaperSample kind={kind} size={size} quantity={quantity} />
        </section>
        <section id="configurateur" className="workspace">
          <div className="section-head">
            <p className="eyebrow">
              <span className="accent-line" />
              Configurateur
            </p>
            <h2>
              Le brief d’impression<span>.</span>
            </h2>
          </div>
          <div className="layout">
            <form onSubmit={preview} className="card form" id="quote">
              <fieldset>
                <legend>Support à imprimer</legend>
                <div className="products">
                  {Object.entries(products).map(([key, item]) => (
                    <button
                      type="button"
                      key={key}
                      aria-pressed={kind === key}
                      onClick={() => {
                        if (kind !== key) changeProduct(key);
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="row">
                <label>
                  Format
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                  >
                    {product.sizes.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Quantité
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="10000000"
                    step="1"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </label>
              </div>
              <div className="row">
                <label>
                  {product.finish}
                  <select
                    value={finish}
                    onChange={(e) => setFinish(e.target.value)}
                  >
                    {product.options.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                {hasExtra && (
                  <label>
                    {extraLabel}
                    <input
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max="5000"
                      step="1"
                      required
                      value={extra}
                      onChange={(e) => setExtra(e.target.value)}
                    />
                  </label>
                )}
                <label>
                  Date souhaitée <small>(facultatif)</small>
                  <input
                    type="date"
                    name="date"
                    min={minDate || undefined}
                    onFocus={() => setMinDate(localDate(new Date()))}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </label>
              </div>
              <label>
                Précisions <small>(facultatif)</small>
                <textarea
                  rows="2"
                  maxLength="600"
                  placeholder="Papier, numérotation, disponibilité du visuel…"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
              <button type="submit" className="primary" ref={openButton}>
                Voir le message préparé
              </button>
            </form>
            <aside className="ticket" aria-label="Récapitulatif">
              <div className="ticket-head">
                Fiche de demande
                <span className="printer-bars" aria-hidden="true" />
              </div>
              <p className="ticket-title">{product.name}</p>
              <dl>
                <div>
                  <dt>Format</dt>
                  <dd>{size}</dd>
                </div>
                <div>
                  <dt>Tirage</dt>
                  <dd>{quantityLabel} ex.</dd>
                </div>
                <div>
                  <dt>{product.finish}</dt>
                  <dd>{finish}</dd>
                </div>
                {hasExtra && (
                  <div>
                    <dt>{extraLabel}</dt>
                    <dd>{extra || "—"}</dd>
                  </div>
                )}
                <div>
                  <dt>Échéance</dt>
                  <dd>{printDate(date)}</dd>
                </div>
              </dl>
              <p className="ticket-note">
                L’atelier confirme le prix et le délai après lecture de la
                demande.
              </p>
            </aside>
          </div>
          {studio?.source && (
            <details className="why">
              <summary>Pourquoi cet exemple pour {studio.name} ?</summary>
              <p>{studio.observation}</p>
              <a href={"/imprimerie/audit?url=" + encodeURIComponent(studio.source)}>
                Voir le relevé de la page de contact
              </a>
            </details>
          )}
        </section>
      </main>
      <footer className="footer">
        <div className="shell footer-inner">
          <span>
            Papier<span className="logo-dot">.</span>
          </span>
          <p>
            Prototype indépendant de{" "}
            <a href="https://edim-joseph-portfolio.vercel.app/">Joseph Edim</a>
            {studio ? " pour " + studio.name : ""}.
          </p>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        onClose={() => {
          setShow(false);
          openButton.current?.focus();
        }}
      >
        {show && (
          <div className="modal">
            <button
              type="button"
              className="x"
              onClick={close}
              aria-label="Fermer le message"
            >
              ×
            </button>
            <p className="eyebrow">
              <span className="accent-line" />
              Aperçu
            </p>
            <h2 id="dialog-title">
              Votre message<span>.</span>
            </h2>
            <p>
              Vous pouvez le copier ou choisir un destinataire dans votre
              messagerie. L’envoi reste manuel.
            </p>
            <textarea
              ref={text}
              aria-label="Message préparé"
              readOnly
              rows="9"
              value={message}
            />
            <div className="actions">
              <button type="button" className="primary" onClick={copy}>
                Copier le message
              </button>
              <a
                className="alt"
                href={"https://wa.me/?text=" + encodeURIComponent(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ouvrir WhatsApp
              </a>
              <a
                className="mail"
                href={
                  "mailto:?subject=" +
                  encodeURIComponent("Demande de devis · " + product.name) +
                  "&body=" +
                  encodeURIComponent(message)
                }
              >
                Ouvrir par e-mail
              </a>
            </div>
            <p className="status" role="status">
              {copyStatus}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
