
import { Phone } from "lucide-react";

interface StickyCallButtonProps {
  phoneNumber: string;
}

export default function StickyCallButton({
  phoneNumber,
}: StickyCallButtonProps) {
  return (
    <a
      href={`tel:${phoneNumber}`}
      aria-label="Call Xenloop"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:bg-indigo-700"
    >
      <Phone size={20} />
      <span className="hidden sm:inline">Call Us</span>
    </a>
  );
}
