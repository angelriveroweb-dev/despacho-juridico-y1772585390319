import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function StickyCallBar() {
    // Clean phone number for tel: link (remove spaces/dashes)
    const rawPhone = config.contact.phone.replace(/[^0-9+]/g, '');
    // Assuming WhatsApp is same number or configured. Using rawPhone for now.
    const whatsappUrl = `https://wa.me/${rawPhone.replace('+', '')}`;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F1216] border-t border-white/10 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
            <Button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none shadow-lg shadow-green-900/20 h-12 rounded-xl"
                onClick={() => window.open(whatsappUrl, '_blank')}
            >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-[#D4AF37] hover:bg-[#B59025] text-black border-none shadow-lg shadow-[#D4AF37]/20 h-12 rounded-xl font-bold"
                onClick={() => window.location.href = `tel:${rawPhone}`}
            >
                <Phone className="w-5 h-5 mr-2" />
                Llamar
            </Button>
        </div>
    );
}