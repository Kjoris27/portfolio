import "./style.css";

export const metadata = {
  title: "Papier — Devis d’impression",
  description:
    "Choisissez un support et préparez une demande de devis d’impression à partager.",
  robots: { index: false, follow: false },
};
export default function Layout({ children }) {
  return (
    <div className="papier">{children}</div>
  );
}
