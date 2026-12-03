const LOGO_URL_ROOT = "/images/vouchers";

export const PROMOTION_PARTNERS: {
  id: string;
  name: string;
  code: string;
  logoUrl: string;
}[] = [
  {
    id: "ptr-bca",
    name: "Bank Central Asia",
    code: "BCA",
    logoUrl: `${LOGO_URL_ROOT}/bca-logo.png`,
  },
  {
    id: "ptr-cimb",
    name: "CIMB Niaga",
    code: "CIMB",
    logoUrl: `${LOGO_URL_ROOT}/cimbniaga-logo.png`,
  },
  {
    id: "ptr-jago",
    name: "Jago",
    code: "JAGO",
    logoUrl: `${LOGO_URL_ROOT}/jago-logo.png`,
  },
  {
    id: "ptr-ovo",
    name: "OVO",
    code: "OVO",
    logoUrl: `${LOGO_URL_ROOT}/OVO-logo.png`,
  },
  {
    id: "ptr-ocbc",
    name: "OCBC",
    code: "OCBC",
    logoUrl: `${LOGO_URL_ROOT}/OCBC-logo.png`,
  },
];

export const PROMOTION_PARTNER_CODE_LIST = PROMOTION_PARTNERS.map(
  (partner) => partner.code
);
