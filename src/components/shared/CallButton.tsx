import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/config/business";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CallButtonProps = {
  className?: string;
  variant?: "call" | "default" | "secondary" | "outline";
  size?: "default" | "sm" | "lg";
  showIcon?: boolean;
  label?: string;
};

export function CallButton({
  className,
  variant = "call",
  size = "default",
  showIcon = true,
  label = "Call Now",
}: CallButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={cn(className)}>
      <a href={`tel:${business.phoneTel}`} aria-label={`Call ${business.name} on ${business.phone}`}>
        {showIcon && <Phone className="h-4 w-4" aria-hidden="true" />}
        {label}
      </a>
    </Button>
  );
}

export function PhoneLink({ className }: { className?: string }) {
  return (
    <a
      href={`tel:${business.phoneTel}`}
      className={cn(
        "font-semibold text-brand-800 transition-colors hover:text-brand-600",
        className,
      )}
    >
      {business.phone}
    </a>
  );
}

export function QuoteLink({
  className,
  variant = "secondary",
}: {
  className?: string;
  variant?: "call" | "default" | "secondary" | "outline";
}) {
  return (
    <Button asChild variant={variant} className={className}>
      <Link href="/contact#quote-form">Request a Quote</Link>
    </Button>
  );
}
