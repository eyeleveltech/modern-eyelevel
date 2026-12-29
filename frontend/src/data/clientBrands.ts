import brigadeLogo from "@/assets/global/logos/brigade.svg";
import cavinsLogo from "@/assets/global/logos/cavins.png";
import dinamalarLogo from "@/assets/global/logos/dinamalar.png";
import herWillLogo from "@/assets/global/logos/her-will.png";
import tnpaLogo from "@/assets/global/logos/logo_11.png";
import tnpplLogo from "@/assets/global/logos/logo_13.png";
import daOneLogo from "@/assets/global/logos/logo_16.png";
import vilaasaLogo from "@/assets/global/logos/logo_6.png";
import pickabuuuLogo from "@/assets/global/logos/pickabuuu.png";
import rightHospitalsLogo from "@/assets/global/logos/right-hospitals.png";
import vertxLogo from "@/assets/global/logos/vertx.svg";
import vosoLogo from "@/assets/global/logos/voso.png";

export interface ClientBrand {
  name: string;
  /** Left out when we don't have the logo file yet; the name is shown instead. */
  logo?: string;
}

export const clientBrands = {
  rightHospitals: { name: "Right Hospitals", logo: rightHospitalsLogo },
  herWill: { name: "Her Will", logo: herWillLogo },
  vertx: { name: "VERTX", logo: vertxLogo },
  pickabuuu: { name: "Pickabuuu", logo: pickabuuuLogo },
  voso: { name: "VOSO Sports", logo: vosoLogo },
  dinamalar: { name: "Dinamalar", logo: dinamalarLogo },
  cavins: { name: "Cavin’s", logo: cavinsLogo },
  tnpa: {
    name: "Tamil Nadu Pickleball Association",
    logo: tnpaLogo,
  },
  tnppl: { name: "TNPPL", logo: tnpplLogo },
  daOne: { name: "Da One Sports", logo: daOneLogo },
  brigade: { name: "Brigade Group", logo: brigadeLogo },
  vilaasa: { name: "Vilaasa Estates", logo: vilaasaLogo },
} satisfies Record<string, ClientBrand>;
