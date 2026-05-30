import Link from "next/link";
import { business, getCompanyLegalLines, getRegisteredOfficeAddress } from "@/config/business";
import { cn } from "@/lib/utils";

type CompanyLegalNoticeProps = {
  className?: string;
  variant?: "footer" | "inline" | "panel";
};

export function CompanyLegalNotice({
  className,
  variant = "footer",
}: CompanyLegalNoticeProps) {
  const lines = getCompanyLegalLines();

  if (variant === "inline") {
    return (
      <p className={cn("text-sm text-slate-600", className)}>
        {business.company.legalName} trading as {business.name}
      </p>
    );
  }

  if (variant === "panel") {
    return (
      <div
        className={cn(
          "rounded-xl border border-brand-100 bg-brand-50 p-6 text-sm leading-relaxed text-slate-600",
          className,
        )}
      >
        <h2 className="text-lg font-semibold text-brand-900">Company Information</h2>
        <dl className="mt-4 space-y-3">
          <div>
            <dt className="font-medium text-brand-900">Legal entity</dt>
            <dd>{business.company.legalName}</dd>
          </div>
          <div>
            <dt className="font-medium text-brand-900">Trading name</dt>
            <dd>{business.name}</dd>
          </div>
          <div>
            <dt className="font-medium text-brand-900">Company type</dt>
            <dd>
              {business.company.type} registered in {business.company.jurisdiction}
            </dd>
          </div>
          {business.company.companyNumber ? (
            <div>
              <dt className="font-medium text-brand-900">Company number</dt>
              <dd>
                <Link
                  href={`${business.company.companiesHouseUrl}company/${business.company.companyNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-700 hover:underline"
                >
                  {business.company.companyNumber}
                </Link>
              </dd>
            </div>
          ) : null}
          {business.company.vatNumber ? (
            <div>
              <dt className="font-medium text-brand-900">VAT number</dt>
              <dd>{business.company.vatNumber}</dd>
            </div>
          ) : null}
          <div>
            <dt className="font-medium text-brand-900">Registered office</dt>
            <dd>{getRegisteredOfficeAddress()}</dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <div className={cn("space-y-1 text-xs leading-relaxed text-slate-400", className)}>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}
