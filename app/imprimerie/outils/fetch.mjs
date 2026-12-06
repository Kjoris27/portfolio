const MAX_BYTES = 5_000_000;
const endpoint = "https://validator.w3.org/nu/";

export function publicURL(input) {
  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error("Saisissez une URL complète commençant par https://.");
  }
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.port ||
    !url.hostname.includes(".") ||
    /[\[\]:]|^[\d.]+$|\.(?:local|lan|internal|localhost|test|invalid|onion)\.?$/i.test(
      url.hostname,
    )
  ) {
    throw new Error(
      "Utilisez une page publique sur un nom de domaine, sans identifiants ni port particulier.",
    );
  }
  url.hash = "";
  return url.href;
}

// The browser only contacts the public Nu checker. Review one page per explicit request.
export async function readPage(input, signal) {
  const url = publicURL(input);
  const query = new URLSearchParams({
    doc: url,
    showsource: "yes",
    out: "json",
  });
  const result = await fetch(endpoint + "?" + query, {
    signal,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { Accept: "application/json" },
  });
  if (!result.ok)
    throw new Error(
      result.status === 429
        ? "Le service de lecture est momentanément saturé."
        : "Le service de lecture n’a pas pu obtenir la page (HTTP " +
            result.status +
            ").",
    );
  const reader = result.body.getReader();
  const decoder = new TextDecoder();
  let length = 0,
    raw = "";
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      length += part.value.byteLength;
      if (length > MAX_BYTES) {
        await reader.cancel();
        throw new Error(
          "Le rapport dépasse 5 Mo. Importez la page enregistrée.",
        );
      }
      raw += decoder.decode(part.value, { stream: true });
    }
    raw += decoder.decode();
  } finally {
    reader.releaseLock();
  }
  const data = JSON.parse(raw);
  if (
    data.messages?.some((item) => item.type === "non-document-error") ||
    !data.source?.code?.trim()
  )
    throw new Error(
      "La page n’a pas fourni de HTML lisible. Vous pouvez importer une copie enregistrée.",
    );
  return { url, html: data.source.code };
}
