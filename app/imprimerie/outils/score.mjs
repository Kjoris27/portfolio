import { load } from "cheerio/slim";

const clean = (text) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const shorten = (text) =>
  (text || "").replace(/\s+/g, " ").trim().slice(0, 100);

export function analyse(html, url) {
  const $ = load(html);
  $("script,style,template,noscript,[hidden],[aria-hidden=true]").remove();
  const fields = [];
  $("input,select,textarea,[role=combobox]").each((_, element) => {
    const e = $(element);
    if (
      ["hidden", "submit", "button", "reset", "image", "password"].includes(
        (e.attr("type") || "").toLowerCase(),
      )
    )
      return;
    const id = e.attr("id");
    const labels = id
      ? $("label[for]")
          .filter((_, label) => $(label).attr("for") === id)
          .map((_, label) => $(label).text())
          .get()
      : [];
    const labelled = (e.attr("aria-labelledby") || "")
      .split(/\s+/)
      .filter(Boolean)
      .map((key) =>
        $("[id]")
          .filter((_, n) => $(n).attr("id") === key)
          .first()
          .text(),
      );
    const words = [
      ...labels,
      ...labelled,
      e
        .parents("label")
        .first()
        .clone()
        .find("select,textarea")
        .remove()
        .end()
        .text(),
      e.attr("aria-label"),
      e.attr("placeholder"),
      e.attr("title"),
      e.attr("name"),
      id,
    ];
    if (e.is("select"))
      words.push(
        e
          .find("option")
          .map((_, opt) => $(opt).text())
          .get()
          .join(" "),
      );
    if (["radio", "checkbox"].includes(e.attr("type")))
      words.push(e.attr("value"));
    const value = words.filter(Boolean).join(" ").replace(/[_-]+/g, " ");
    fields.push({
      value: clean(value),
      display: shorten(words.find((t) => t && t.trim()) || "Champ HTML"),
      type: e.attr("type") || "",
    });
  });
  $("fieldset").each((_, el) => {
    const group = $(el);
    if (
      group.find("button[aria-pressed],input[type=radio],input[type=checkbox]")
        .length
    ) {
      const legend = shorten(group.children("legend").text());
      if (legend)
        fields.push({ value: clean(legend), display: legend, type: "group" });
    }
  });
  const body = $("body").text();
  const links = $("a[href]")
    .map((_, a) => $(a).attr("href"))
    .get();
  const channel =
    links.some((h) =>
      /^(?:tel:|mailto:|(?:https?:)?\/\/(?:wa\.me\/|(?:api|web)\.whatsapp\.com\/))/i.test(
        h,
      ),
    ) || /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(body);
  const rules = [
    [
      "Prestation ou support",
      /support|prestation|service|produit|flyer|carnet|carte(?:s)? de visite|brochure|offset|serigraph|broderie|product|service type/,
      "Proposer une liste courte des prestations que l’atelier chiffre le plus souvent.",
    ],
    [
      "Format ou dimensions",
      /\bformat\b|dimension|largeur|hauteur|paper size|\bsize\b|\b(a[3-6])\b/,
      "Donner le choix entre les formats courants et une dimension libre.",
    ],
    [
      "Quantité ou tirage",
      /quantit|tirage|exemplaire|number of copies|\bqty\b|nombre de copies/,
      "Demander un nombre d’exemplaires avant la transmission du brief.",
    ],
    [
      "Date de livraison souhaitée",
      /delai|echeance|livraison souhaitee|date souhaitee|date de livraison|date de retrait|date limite|deadline|due date|delivery date|date souhait|delivery time|date de reception/,
      "Prévoir une date souhaitée avec une option « À convenir ».",
    ],
  ];
  const criteria = [
    {
      name: "Contact direct",
      found: channel,
      evidence: channel
        ? "Lien de contact, adresse e-mail ou lien WhatsApp repéré."
        : "Aucun de ces moyens de contact repéré dans le HTML.",
      tip: "Afficher un moyen de joindre rapidement l’équipe qui établit les devis.",
    },
  ];
  for (const [name, pattern, tip] of rules) {
    const hit = fields.find((f) => pattern.test(f.value));
    criteria.push({
      name,
      found: Boolean(hit),
      evidence: hit
        ? "Champ repéré : " + hit.display
        : "Champ dédié non repéré dans le HTML reçu.",
      tip,
    });
  }
  const viewport = $('meta[name="viewport"]').attr("content") || "";
  return {
    url,
    checkedAt: new Date().toISOString(),
    title: shorten($("title").first().text()) || "Titre non repéré",
    score: criteria.filter((c) => c.found).length * 20,
    criteria,
    details: {
      viewport: /width\s*=\s*device-width/i.test(viewport),
      fields: fields.length,
      forms: $("form").length,
      h1: $("h1").length,
    },
  };
}
