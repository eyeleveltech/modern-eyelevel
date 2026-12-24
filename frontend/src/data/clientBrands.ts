import tnpaLogo from "@/assets/global/logos/logo_11.png";
import tnpplLogo from "@/assets/global/logos/logo_13.png";
import daOneLogo from "@/assets/global/logos/logo_16.png";
import vilaasaLogo from "@/assets/global/logos/logo_6.png";

export interface ClientBrand {
  name: string;
  /** Left out when we don't have the logo file yet; the name is shown instead. */
  logo?: string;
  /** A badge with lettering inside, which needs its shading kept on green. */
  isBadge?: boolean;
}

export const clientBrands = {
  rightHospitals: { name: "Right Hospitals" },
  herWill: { name: "Her Will" },
  vertx: { name: "VERTX" },
  pickabuuu: { name: "Pickabuuu" },
  voso: { name: "VOSO Sports" },
  dinamalar: { name: "Dinamalar" },
  cavins: { name: "Cavin’s" },
  tnpa: {
    name: "Tamil Nadu Pickleball Association",
    logo: tnpaLogo,
    isBadge: true,
  },
  tnppl: { name: "TNPPL", logo: tnpplLogo, isBadge: true },
  daOne: { name: "Da One Sports", logo: daOneLogo },
  vilaasa: { name: "Vilaasa Estates", logo: vilaasaLogo },
} satisfies Record<string, ClientBrand>;
