import { Phone } from "lucide-react";
import { COLLISION_LINE_DISPLAY, COLLISION_LINE_HREF } from "@/config/business";

interface CollisionLineProps {
  className?: string;
}

// Direct collision line as visible text (not an image), so it can be read by people and crawlers.
const CollisionLine = ({ className = "" }: CollisionLineProps) => (
  <p className={`text-lg text-gray-300 font-rajdhani font-medium text-center ${className}`}>
    Collision estimates, direct line:{" "}
    <a
      href={COLLISION_LINE_HREF}
      data-call-location="page_body"
      className="whitespace-nowrap font-bold text-neon-cyan hover:text-neon-pink transition-colors duration-300"
    >
      <Phone className="mr-1 inline align-[-3px]" size={18} aria-hidden="true" />
      {COLLISION_LINE_DISPLAY}
    </a>
  </p>
);

export default CollisionLine;
