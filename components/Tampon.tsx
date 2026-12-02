import { ROUGE, pochoir } from "@/components/polices";

// Tampon rouge qui tremble (le « TOUJOURS À VENDRE » de la série). L'animation est dans app/globals.css.
export default function Tampon({ texte, fond = "#0a0a0a" }: { texte: string; fond?: string }) {
  return (
    <span className="tampon-vibre inline-block">
      <span
        className={`${pochoir.className} inline-block whitespace-nowrap border-2 px-1.5 py-[3px] text-[9px] leading-none tracking-[0.12em] uppercase`}
        style={{ color: ROUGE, borderColor: ROUGE, backgroundColor: fond, transform: "rotate(-7deg)" }}
      >
        {texte}
      </span>
    </span>
  );
}
