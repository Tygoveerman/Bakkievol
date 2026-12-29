import Image from "next/image";

/**
 * Betaalmethoden als logo's (officiële payment icons, 38×24). Alleen wat de
 * checkout echt aanbiedt (gecontroleerd 29-12-2026). Zet iDEAL en Bancontact
 * pas terug als ze in Shopify Payments aanstaan.
 */
const methods = [
  { name: "Visa", src: "/images/payment/visa.svg" },
  { name: "Mastercard", src: "/images/payment/mastercard.svg" },
  { name: "Apple Pay", src: "/images/payment/apple-pay.svg" },
  { name: "PayPal", src: "/images/payment/paypal.svg" },
  { name: "Klarna", src: "/images/payment/klarna.svg" },
];

export function PaymentMethods({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Betaalmethoden" className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {methods.map((method) => (
        <li key={method.name}>
          <Image src={method.src} alt={method.name} title={method.name} width={38} height={24} />
        </li>
      ))}
    </ul>
  );
}
