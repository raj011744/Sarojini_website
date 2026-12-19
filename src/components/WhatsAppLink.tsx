import type { ReactNode } from "react";
import { whatsappUrl } from "../lib/whatsapp";

type Props = {
  message: string;
  children: ReactNode;
  className?: string;
};

export function WhatsAppLink({ message, children, className = "btn" }: Props) {
  return (
    <a className={className} href={whatsappUrl(message)} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
