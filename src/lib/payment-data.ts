export type PaymentLogo = {
  name: string;
  src: string;
};

export type CountryPaymentOptions = {
  name: string;
  flagCode: string;
  methods: string[];
};

export const paymentLogos: PaymentLogo[] = [
  { name: "Airtel Money", src: "https://nyole.com/images/moyens/airtel.svg?v=4868ddaf" },
  { name: "Coris Money", src: "https://nyole.com/images/moyens/coris_money.svg?v=032013e8" },
  { name: "Carte bancaire", src: "https://nyole.com/images/moyens/credit_card.svg?v=10025816" },
  { name: "Expresso", src: "https://nyole.com/images/moyens/expresso.svg?v=ef425a8f" },
  { name: "Free Money", src: "https://nyole.com/images/moyens/freemoney_sn.svg?v=945b939d" },
  { name: "MTN MoMo", src: "https://nyole.com/images/moyens/momo.svg?v=bbe4389e" },
  { name: "Moov Money", src: "https://nyole.com/images/moyens/moov_money.svg?v=b7390b4a" },
  { name: "MVola", src: "https://www.gsma.com/get-involved/gsma-membership/wp-content/uploads/2023/05/MVola_brand_new_vert-04.png" },
  { name: "M-Pesa", src: "https://nyole.com/images/moyens/mpesa.svg?v=ec7ea96a" },
  { name: "Orange Money", src: "https://nyole.com/images/moyens/orange_money.svg?v=901e3271" },
  { name: "Tigo Pesa", src: "https://nyole.com/images/moyens/tigo.svg?v=8c9dae70" },
  { name: "T-Money", src: "https://nyole.com/images/moyens/togocel.svg?v=cabdd238" },
  { name: "Vodafone Cash", src: "https://nyole.com/images/moyens/vodafone_gh.svg?v=075297f7" },
  { name: "Wave", src: "https://nyole.com/images/moyens/wave.svg?v=563d5494" },
  { name: "Wizall", src: "https://nyole.com/images/moyens/wizall_sn.svg?v=583e0e24" },
];

export const availableCountries: CountryPaymentOptions[] = [
  { name: "Bénin", flagCode: "bj", methods: ["Carte bancaire", "Moov Money", "MTN MoMo"] },
  { name: "Burkina Faso", flagCode: "bf", methods: ["Carte bancaire", "Coris Money", "Moov Money", "Orange Money"] },
  { name: "Cameroun", flagCode: "cm", methods: ["Carte bancaire", "MTN MoMo", "Orange Money"] },
  { name: "Congo", flagCode: "cg", methods: ["Airtel Money", "Carte bancaire", "MTN MoMo"] },
  { name: "Côte d’Ivoire", flagCode: "ci", methods: ["Carte bancaire", "Moov Money", "MTN MoMo", "Orange Money", "Wave"] },
  { name: "Éthiopie", flagCode: "et", methods: ["Carte bancaire", "M-Pesa"] },
  { name: "Gabon", flagCode: "ga", methods: ["Airtel Money", "Carte bancaire"] },
  { name: "Ghana", flagCode: "gh", methods: ["Airtel Money", "Carte bancaire", "MTN MoMo", "Vodafone Cash"] },
  { name: "Kenya", flagCode: "ke", methods: ["Carte bancaire", "M-Pesa"] },
  { name: "Lesotho", flagCode: "ls", methods: ["Carte bancaire", "M-Pesa"] },
  { name: "Madagascar", flagCode: "mg", methods: ["MVola", "Airtel Money", "Orange Money"] },
  { name: "Malawi", flagCode: "mw", methods: ["Airtel Money", "Carte bancaire", "MTN MoMo"] },
  { name: "Mali", flagCode: "ml", methods: ["Carte bancaire", "Moov Money", "Orange Money"] },
  { name: "Mozambique", flagCode: "mz", methods: ["Carte bancaire", "MTN MoMo"] },
  { name: "Nigeria", flagCode: "ng", methods: ["Airtel Money", "Carte bancaire", "MTN MoMo"] },
  { name: "Ouganda", flagCode: "ug", methods: ["Airtel Money", "Carte bancaire", "MTN MoMo"] },
  { name: "République démocratique du Congo", flagCode: "cd", methods: ["Airtel Money", "Carte bancaire", "M-Pesa", "Orange Money"] },
  { name: "Rwanda", flagCode: "rw", methods: ["Airtel Money", "Carte bancaire", "MTN MoMo"] },
  { name: "Sénégal", flagCode: "sn", methods: ["Carte bancaire", "Expresso", "Free Money", "Orange Money", "Wave", "Wizall"] },
  { name: "Sierra Leone", flagCode: "sl", methods: ["Carte bancaire", "Orange Money"] },
  { name: "Tanzanie", flagCode: "tz", methods: ["Airtel Money", "Carte bancaire", "M-Pesa", "MTN MoMo", "Tigo Pesa"] },
  { name: "Togo", flagCode: "tg", methods: ["Carte bancaire", "Moov Money", "T-Money"] },
  { name: "Zambie", flagCode: "zm", methods: ["Airtel Money", "Carte bancaire", "MTN MoMo"] },
];
