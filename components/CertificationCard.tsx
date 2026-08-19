import { FileText } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";

export function CertificationCard({
  title,
  issuer,
  documentHref,
  index,
}: {
  title: string;
  issuer: string;
  documentHref: string | null;
  index: number;
}) {
  return (
    <FadeIn delay={index * 0.05}>
      <article className="flex h-full flex-col border border-line bg-paper-raised p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-line text-blue">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-navy">{title}</h3>
            <p className="mt-1 text-sm text-muted">{issuer}</p>
          </div>
        </div>
        <div className="mt-auto pt-5">
          {documentHref ? (
            <a
              href={documentHref}
              className="text-sm font-medium text-blue hover:text-blue-bright"
              target="_blank"
              rel="noopener noreferrer"
            >
              View certificate
            </a>
          ) : (
            <p className="text-xs text-muted">
              Document placeholder — add a file under{" "}
              <code className="font-mono">public/certificates/</code> and set the link
              in <code className="font-mono">data/certifications.ts</code>.
            </p>
          )}
        </div>
      </article>
    </FadeIn>
  );
}
