import logo_1 from "@/assets/global/logos/logo_1.png";
import logo_2 from "@/assets/global/logos/logo_2.png";
import logo_3 from "@/assets/global/logos/logo_3.webp";
import logo_4 from "@/assets/global/logos/logo_4.png";
import logo_5 from "@/assets/global/logos/logo_5.png";
import logo_6 from "@/assets/global/logos/logo_6.png";
import logo_7 from "@/assets/global/logos/logo_7.png";
import logo_8 from "@/assets/global/logos/logo_8.png";
import logo_9 from "@/assets/global/logos/logo_9.png";
import logo_10 from "@/assets/global/logos/logo_10.png";
import logo_11 from "@/assets/global/logos/logo_11.png";
import logo_12 from "@/assets/global/logos/logo_12.png";
import logo_13 from "@/assets/global/logos/logo_13.png";
import logo_14 from "@/assets/global/logos/logo_14.png";
import logo_15 from "@/assets/global/logos/logo_15.png";
import logo_16 from "@/assets/global/logos/logo_16.png";

import { LOGO_DETAILED, LOGO_WHITE } from "@/lib/logoTone";

const clientLogos = [
  logo_1,
  logo_2,
  logo_3,
  logo_4,
  logo_5,
  logo_6,
  logo_7,
  logo_8,
  logo_9,
  logo_10,
  logo_11,
  logo_12,
  logo_13,
  logo_14,
  logo_15,
  logo_16,
];

const badgeLogos = new Set<string>([
  logo_11,
  logo_12,
  logo_13,
  logo_14,
  logo_15,
]);

/** One slow row of logos. It stops while the pointer is over it. */
const ClientLogos = () => {
  return (
    <section className="relative z-10 overflow-hidden bg-forest-deep py-8 text-foreground md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 lg:flex-row lg:items-center lg:gap-12">
        <h2 className="type-label-sm max-w-[13rem] shrink-0">
          Brands we&rsquo;ve worked with
        </h2>
        <div className="group min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="flex w-max animate-join-league-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]">
            {[0, 1, 2].map((group) => (
              // The gap and the trailing padding must stay equal, or the
              // spacing jumps where the row loops.
              <ul
                key={group}
                aria-hidden={group > 0}
                className="flex shrink-0 items-center gap-14 pr-14"
              >
                {clientLogos.map((logo, idx) => (
                  <li key={idx} className="flex h-16 items-center">
                    <img
                      loading="lazy"
                      src={logo}
                      alt={group > 0 ? "" : "Client logo"}
                      className={`max-h-16 max-w-[9rem] object-contain ${
                        badgeLogos.has(logo) ? LOGO_DETAILED : LOGO_WHITE
                      }`}
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
