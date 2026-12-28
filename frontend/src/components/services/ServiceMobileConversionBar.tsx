import { MessageCircle } from "lucide-react";
import type { ServiceMobileBarContent } from "@/types/serviceLanding";

/** Two buttons that stay at the bottom of the screen on phones and tablets. */
export function ServiceMobileConversionBar({
  content,
  formHref,
}: {
  content: ServiceMobileBarContent;
  /** The first enquiry form on the page. */
  formHref: string;
}) {
  const whatsappHref = `https://wa.me/919789099499?text=${encodeURIComponent(
    content.whatsappMessage,
  )}`;

  return (
    <>
      <style>{`
        @media (max-width: 1023px) {
          .eyelevel-global-whatsapp {
            display: none !important;
          }
          .eyelevel-back-to-top {
            bottom: 5.5rem !important;
          }
        }
      `}</style>

      <div
        data-service-mobile-bar="true"
        role="region"
        aria-label="Mobile quick contact actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-primary/20 bg-forest-deep/95 px-4 py-3 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href={content.ctaHref ?? formHref}
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-primary-foreground bg-brand-yellow px-4 py-2 font-bricolage text-sm font-semibold text-primary-foreground shadow-neo-sm"
          >
            <span>{content.ctaLabel}</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#0a0a0a] bg-[#25D366] px-4 py-2 font-bricolage text-sm font-semibold text-[#0a0a0a] shadow-neo-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp us</span>
          </a>
        </div>
      </div>
    </>
  );
}
