import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import JotformEmbed from "@/components/JotformEmbed";
import { JOTFORM_FORMS } from "@/lib/jotformEmbed";

interface ExoticRentalBookingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

// El título y el texto visibles son los del formulario; los de la ventana quedan para lectores de pantalla.
const ExoticRentalBookingForm = ({ isOpen, onClose }: ExoticRentalBookingFormProps) => (
  <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-neon-purple/30 p-2 pt-12 sm:p-4 sm:pt-12">
      <DialogHeader className="sr-only">
        <DialogTitle>Request an Exotic Rental</DialogTitle>
        <DialogDescription>We will contact you to confirm availability and finalize your booking.</DialogDescription>
      </DialogHeader>
      <JotformEmbed
        formId={JOTFORM_FORMS.exoticRental}
        title="Request an Exotic Rental"
        initialHeight={1100}
        sentTitle="Request Sent Successfully!"
        sentText="We'll contact you to confirm availability and finalize your booking."
      />
    </DialogContent>
  </Dialog>
);

export default ExoticRentalBookingForm;
