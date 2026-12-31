import { useRef } from "react";
import JotformEmbed from "@/components/JotformEmbed";
import { ESTIMATE_HEADING_ID, ESTIMATE_SECTION_ID } from "@/lib/cbAnchor";
import { CB_CONFIRMATION } from "@/lib/cbCopy";
import { trackGenerateLead } from "@/lib/cbDataLayer";
import { JOTFORM_FORMS } from "@/lib/jotformEmbed";
import { cn } from "@/lib/utils";

const TITLE = "Request a Custom Build Estimate";

/**
 * Solicitud de Custom Builds en Jotform (TRD-052). El título visible es el del formulario; el h2 queda para lectores de
 * pantalla y como destino del foco. generate_lead sale cuando Jotform confirma que recibió el envío, una sola vez, con
 * un identificador al azar que no lleva datos de la persona (anl-06 §3).
 */
const EstimateRequest = ({ className }: { className?: string }) => {
  const leadId = useRef<string>();
  return (
    <section id={ESTIMATE_SECTION_ID} className={cn("min-w-0 scroll-mt-28", className)} aria-labelledby={ESTIMATE_HEADING_ID}>
      <h2 id={ESTIMATE_HEADING_ID} tabIndex={-1} className="sr-only">{TITLE}</h2>
      <JotformEmbed
        formId={JOTFORM_FORMS.customBuild}
        title={TITLE}
        initialHeight={1240}
        sentTitle="Request received"
        sentText={CB_CONFIRMATION}
        onSent={() => trackGenerateLead((leadId.current ??= crypto.randomUUID()), true)}
      />
    </section>
  );
};

export default EstimateRequest;
