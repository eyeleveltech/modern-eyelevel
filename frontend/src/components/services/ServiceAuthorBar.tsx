import type { ServiceAuthorContent } from "@/types/serviceLanding";

interface ServiceAuthorBarProps {
  author?: ServiceAuthorContent;
}

function isValidDateString(value?: string): value is string {
  if (!value) return false;
  return !Number.isNaN(Date.parse(value));
}

export function ServiceAuthorBar({ author }: ServiceAuthorBarProps) {
  if (!author) return null;

  const hasName = Boolean(author.name?.trim());
  const hasTitle = Boolean(author.title?.trim());
  const hasValidDate = isValidDateString(author.lastUpdated);

  if (!hasName && !hasTitle && !hasValidDate) {
    return null;
  }

  return (
    <section
      aria-label="Page editorial information"
      className="bg-forest-deep px-4 py-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 font-bricolage text-sm text-foreground/70 sm:flex-row sm:items-center">
        {(hasName || hasTitle) && (
          <p>
            {hasName && (
              <>
                Reviewed by{" "}
                {author.profileUrl ? (
                  <a
                    href={author.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {author.name}
                  </a>
                ) : (
                  <span className="font-semibold text-foreground">
                    {author.name}
                  </span>
                )}
              </>
            )}
            {hasTitle && (
              <span className="text-foreground/60">
                {hasName ? ` · ${author.title}` : author.title}
              </span>
            )}
          </p>
        )}

        {hasValidDate && author.lastUpdated && (
          <p className="text-foreground/60">
            Last updated:{" "}
            <time dateTime={author.lastUpdated} className="text-foreground/80">
              {author.lastUpdatedLabel || author.lastUpdated}
            </time>
          </p>
        )}
      </div>
    </section>
  );
}
