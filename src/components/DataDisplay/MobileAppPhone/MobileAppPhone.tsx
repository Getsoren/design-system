import type { ReactNode } from "react";
import mobileAppPhoneUrl from "@/assets/img/mobile-app-phone.webp";
import PhoneWithCode from "@/components/DataDisplay/PhoneWithCode/PhoneWithCode";

export interface MobileAppPhoneProps {
  /**
   * The QR code drawn on the phone's screen, as an SVG or an image: it takes the width of its place. The phone alone
   * without it, the code appearing once given.
   */
  children?: ReactNode;
}

/**
 * A phone picture, an app's camera on its screen, the code that installs the app is drawn on: the same phone as
 * WhatsApp's. The code is the caller's to draw.
 */
const MobileAppPhone = ({ children }: MobileAppPhoneProps) => (
  <PhoneWithCode picture={mobileAppPhoneUrl} testId="mobile-app-phone">
    {children}
  </PhoneWithCode>
);

export default MobileAppPhone;
