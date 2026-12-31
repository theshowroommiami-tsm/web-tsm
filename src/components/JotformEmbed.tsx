import { useEffect, useRef, useState } from "react";
import { CheckCircle } from "lucide-react";
import { currentAttribution } from "@/lib/cbAttribution";
import { jotformHeight, jotformSrc, jotformSubmitted } from "@/lib/jotformEmbed";

interface JotformEmbedProps {
  formId: string;
  title: string;
  /** Alto de reserva hasta que el formulario informa el suyo. */
  initialHeight: number;
  /** Confirmación del sitio: reemplaza la página de gracias de Jotform, que no se lee sobre fondo oscuro. */
  sentTitle: string;
  sentText: string;
  /** Jotform confirmó que recibió el envío. */
  onSent?: () => void;
}

/** Formulario de Jotform embebido. Se carga en el navegador, no en el prerender: necesita la atribución guardada. */
const JotformEmbed = ({ formId, title, initialHeight, sentTitle, sentText, onSent }: JotformEmbedProps) => {
  const frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string>();
  const [height, setHeight] = useState(initialHeight);
  const [sent, setSent] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);
  const notifySent = useRef(onSent);
  notifySent.current = onSent;

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      if (jotformSubmitted(e.origin, e.data, formId)) {
        notifySent.current?.();
        return setSent(true);
      }
      const next = jotformHeight(e.origin, e.data, formId);
      if (next) setHeight(next);
    };
    window.addEventListener("message", onMessage);
    setSrc(jotformSrc(formId, currentAttribution(), window.location.pathname));
    return () => window.removeEventListener("message", onMessage);
  }, [formId]);

  useEffect(() => {
    if (!sent) return;
    confirmation.current?.focus({ preventScroll: true });
    confirmation.current?.scrollIntoView({ block: "center" });
  }, [sent]);

  if (sent) {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className="bg-card rounded-lg p-8 border border-neon-purple/30 text-center outline-none">
        <CheckCircle className="text-neon-cyan mx-auto mb-4" size={48} />
        <h3 className="text-xl font-orbitron font-bold text-white mb-2">{sentTitle}</h3>
        <p className="text-gray-300">{sentText}</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: height }}>
      {src && (
        <iframe
          ref={frame}
          id={`JotFormIFrame-${formId}`}
          title={title}
          src={src}
          className="block w-full border-0"
          style={{ height }}
        />
      )}
    </div>
  );
};

export default JotformEmbed;
