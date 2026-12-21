import tnpaLogo from "@/assets/global/logos/logo_11.png";
import tnpplLogo from "@/assets/global/logos/logo_13.png";
import daOneLogo from "@/assets/global/logos/logo_16.png";
import vilaasaLogo from "@/assets/global/logos/logo_6.png";

export interface ClientBrand {
  name: string;
  /** Left out when we don't have the logo file yet; the name is shown instead. */
  logo?: string;
}

export const clientBrands = {
  rightHospitals: { name: "Right Hospitals" },
  herWill: { name: "Her Will" },
  vertx: { name: "VERTX" },
  pickabuuu: { name: "Pickabuuu" },
  tnpa: { name: "Tamil Nadu Pickleball Association", logo: tnpaLogo },
  tnppl: { name: "TNPPL", logo: tnpplLogo },
  daOne: { name: "Da One Sports", logo: daOneLogo },
  vilaasa: { name: "Vilaasa Estates", logo: vilaasaLogo },
} satisfies Record<string, ClientBrand>;
