import { business, getFormattedAddress, getOpeningHoursDisplay } from "@/config/business";
import { PhoneLink } from "@/components/shared/CallButton";

export function NapBlock({ className }: { className?: string }) {
  return (
    <address className={`not-italic text-sm leading-relaxed text-slate-600 ${className ?? ""}`}>
      <strong className="block text-brand-900">{business.name}</strong>
      <span className="block text-xs text-slate-500">
        {business.company.legalName} · {business.company.type}
      </span>
      <span className="block">{getFormattedAddress()}</span>
      <span className="block">
        Tel: <PhoneLink />
      </span>
      <span className="block">{business.email}</span>
    </address>
  );
}

export function OpeningHoursBlock({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h3 className="mb-2 text-sm font-semibold text-brand-900">Opening Hours</h3>
      <ul className="space-y-1 text-sm text-slate-600">
        {getOpeningHoursDisplay().map((hours) => (
          <li key={hours}>{hours}</li>
        ))}
      </ul>
    </div>
  );
}
