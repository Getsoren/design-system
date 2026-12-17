import type { ReactNode } from "react";
import whatsAppPhoneUrl from "@/assets/img/whatsapp-phone.webp";
import PhoneWithCode from "@/components/DataDisplay/PhoneWithCode/PhoneWithCode";

export interface WhatsAppPhoneProps {
  /**
   * The QR code drawn on the phone's screen, as an SVG or an image: it takes the width of its place. The phone alone
   * without it, the code appearing once given.
   */
  children?: ReactNode;
}

/**
 * A phone picture a WhatsApp QR code is drawn on, for a conversation to scan from a computer. The code is the caller's
 * to draw: no QR library comes with the design system.
 */
const WhatsAppPhone = ({ children }: WhatsAppPhoneProps) => (
  <PhoneWithCode picture={whatsAppPhoneUrl} testId="whatsapp-phone">
    {children}
  </PhoneWithCode>
);

export default WhatsAppPhone;
