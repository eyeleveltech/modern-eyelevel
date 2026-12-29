import joyalukkasLogo from "@/assets/global/logos/logo_1.png";
import heavensElixLogo from "@/assets/global/logos/logo_2.png";
import ohoKidsLogo from "@/assets/global/logos/logo_3.webp";
import rizzfittLogo from "@/assets/global/logos/logo_4.png";
import secretAlchemistLogo from "@/assets/global/logos/logo_5.png";
import lizaRoyaleLogo from "@/assets/global/logos/logo_7.png";
import hiLivingLogo from "@/assets/global/logos/logo_8.png";
import lateenLogo from "@/assets/global/logos/logo_9.png";
import gatacaLogo from "@/assets/global/logos/logo_10.png";
import wpplLogo from "@/assets/global/logos/logo_12.png";
import bengaluruJawansLogo from "@/assets/global/logos/logo_14.png";
import chennaiSuperChampsLogo from "@/assets/global/logos/logo_15.png";
import { clientBrands } from "@/data/clientBrands";

const clientLogos = [
  { name: "Joyalukkas", logo: joyalukkasLogo },
  clientBrands.dinamalar,
  { name: "Heaven’s Elix", logo: heavensElixLogo },
  clientBrands.rightHospitals,
  { name: "Ohokids", logo: ohoKidsLogo },
  clientBrands.cavins,
  { name: "Rizzfitt", logo: rizzfittLogo },
  clientBrands.brigade,
  clientBrands.voso,
  { name: "Secret Alchemist", logo: secretAlchemistLogo },
  clientBrands.herWill,
  clientBrands.vilaasa,
  clientBrands.vertx,
  { name: "Liza Royale", logo: lizaRoyaleLogo },
  clientBrands.pickabuuu,
  { name: "Hi Living", logo: hiLivingLogo },
  { name: "Lateen", logo: lateenLogo },
  { name: "Gataca", logo: gatacaLogo },
  clientBrands.tnpa,
  { name: "Women’s Premier Pickleball League", logo: wpplLogo },
  clientBrands.tnppl,
  { name: "Bengaluru Jawans", logo: bengaluruJawansLogo },
  { name: "Chennai Super Champs", logo: chennaiSuperChampsLogo },
  clientBrands.daOne,
];

/** One slow row of logos. It stops while the pointer is over it. */
const ClientLogos = () => {
  return (
    <section className="relative z-10 bg-forest-deep px-4 pb-10 pt-12 md:px-[5%] md:pb-14 md:pt-[6vw]">
      <div className="mx-auto max-w-[100rem] overflow-hidden rounded-[2rem] border-[3px] border-brand-black bg-[#f5fbe4] pb-9 pt-10 text-brand-black shadow-[0_8px_0_hsl(var(--brand-black))] md:rounded-[4.5rem] md:pb-[4.5vw] md:pt-[4.7vw]">
        <div className="mx-auto mb-8 flex items-center justify-center gap-8 px-4 md:mb-[3.25vw] md:px-[7%]">
          <span aria-hidden="true" className="hidden flex-1 items-center gap-2.5 md:flex">
            <span className="h-0.5 flex-1 bg-gradient-to-r from-transparent to-brand-black" />
            <span className="h-3 w-3 rounded-full bg-brand-black" />
          </span>
          <h2 className="text-center font-display text-[clamp(1.125rem,3.35vw,4rem)] uppercase leading-none tracking-tight">
            Brands we&rsquo;ve <br />
            worked with
          </h2>
          <span aria-hidden="true" className="hidden flex-1 items-center gap-2.5 md:flex">
            <span className="h-3 w-3 rounded-full bg-brand-black" />
            <span className="h-0.5 flex-1 bg-gradient-to-l from-transparent to-brand-black" />
          </span>
        </div>
        <div className="group overflow-hidden motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-join-league-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]">
            {[0, 1, 2].map((group) => (
              // The gap and the trailing padding must stay equal, or the
              // spacing jumps where the row loops.
              <ul
                key={group}
                aria-hidden={group > 0}
                className="flex shrink-0 items-center gap-4 pr-4 md:gap-[1.65vw] md:pr-[1.65vw]"
              >
                {clientLogos.map(({ name, logo }) => (
                  <li
                    key={name}
                    className="flex h-24 w-40 items-center justify-center rounded-2xl bg-white md:h-[clamp(7rem,9vw,10rem)] md:w-[clamp(11rem,14.65vw,16.25rem)] md:rounded-[1.875rem]"
                  >
                    <img
                      loading="lazy"
                      src={logo}
                      alt={group > 0 ? "" : name}
                      className="h-auto max-h-[65%] w-auto max-w-[76%] object-contain"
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
