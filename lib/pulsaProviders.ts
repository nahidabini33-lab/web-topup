export interface Nominal {
  id: string;
  name: string;
  price: number;
  description?: string;
  period?: string;
  tag?: string;
  type: "pulsa" | "kuota";
}

export interface Operator {
  name: string;
  image: string;
  prefixes: string[];
  nominals: Nominal[];
}

export interface Product {
  id: string;
  name: string;
  publisher: string;
  category: string;
  image: string;
  needsServer: boolean;
  operators: Operator[];
}

export const pulsaDataProduct: Product = {
  id: "pulsa-dan-data",
  name: "Pulsa & Paket Data",
  publisher: "All Operator",
  category: "Pulsa & Data",
  image: "/images/pulsa.jpeg",
  needsServer: false,
  operators: [
    // --- TELKOMSEL ---
    {
      name: "Telkomsel",
      image: "/images/telkomsel.jpeg",
      prefixes: ["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"],
      nominals: [
        { id: "tsel-p5k", name: "Pulsa 5.000", price: 6500, type: "pulsa", period: "7 Hari" },
        { id: "tsel-p10k", name: "Pulsa 10.000", price: 11500, type: "pulsa", period: "15 Hari" },
        { id: "tsel-p50k", name: "Pulsa 50.000", price: 50500, type: "pulsa", period: "45 Hari" },
        { id: "tsel-k11gb", name: "Internet Sakti 11 GB", price: 42000, type: "kuota", period: "30 Hari", description: "7GB Utama + 4GB Nonton", tag: "HOT" },
        { id: "tsel-k18gb", name: "Internet Sakti 18 GB", price: 62000, type: "kuota", period: "30 Hari", description: "12GB Utama + 6GB Nonton", tag: "BESTSELLER" },
      ],
    },
    // --- INDOSAT ---
    {
      name: "Indosat",
      image: "/images/indosat.jpeg",
      prefixes: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"],
      nominals: [
        { id: "isat-p5k", name: "Pulsa 5.000", price: 6300, type: "pulsa", period: "7 Hari" },
        { id: "isat-p10k", name: "Pulsa 10.000", price: 11300, type: "pulsa", period: "15 Hari" },
        { id: "isat-p50k", name: "Pulsa 50.000", price: 50200, type: "pulsa", period: "45 Hari" },
        { id: "isat-k15gb", name: "Freedom Internet 15 GB", price: 55000, type: "kuota", period: "30 Hari", description: "15GB Utama + Gratis Nelpon", tag: "HOT" },
      ],
    },
    // --- XL / AXIS ---
    {
      name: "XL / AXIS",
      image: "/images/xl-axis.jpeg",
      prefixes: ["0817", "0818", "0819", "0859", "0877", "0878", "0831", "0832", "0833", "0838"],
      nominals: [
        { id: "xl-p5k", name: "Pulsa 5.000", price: 6400, type: "pulsa", period: "7 Hari" },
        { id: "xl-p10k", name: "Pulsa 10.000", price: 11400, type: "pulsa", period: "15 Hari" },
        { id: "xl-p50k", name: "Pulsa 50.000", price: 50400, type: "pulsa", period: "45 Hari" },
        { id: "xl-k15gb", name: "Xtra Combo Flex 15 GB", price: 65000, type: "kuota", period: "30 Hari", description: "10GB Utama + 5GB Bonus Flexi", tag: "HOT" },
      ],
    },
    // --- TRI ---
    {
      name: "Tri",
      image: "/images/tri.jpeg",
      prefixes: ["0895", "0896", "0897", "0898", "0899"],
      nominals: [
        { id: "tri-p5k", name: "Pulsa 5.000", price: 6000, type: "pulsa", period: "7 Hari" },
        { id: "tri-p10k", name: "Pulsa 10.000", price: 11000, type: "pulsa", period: "15 Hari" },
        { id: "tri-p50k", name: "Pulsa 50.000", price: 49800, type: "pulsa", period: "45 Hari" },
        { id: "tri-k30gb", name: "Happy 30 GB", price: 75000, type: "kuota", period: "30 Hari", description: "22GB Utama + 8GB Lokal", tag: "HOT" },
      ],
    },
    // --- SMARTFREN ---
    {
      name: "Smartfren",
      image: "/images/smartfren.jpeg",
      prefixes: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"],
      nominals: [
        { id: "sf-p5k", name: "Pulsa 5.000", price: 6200, type: "pulsa", period: "7 Hari" },
        { id: "sf-p10k", name: "Pulsa 10.000", price: 11200, type: "pulsa", period: "15 Hari" },
        { id: "sf-p50k", name: "Pulsa 50.000", price: 50000, type: "pulsa", period: "45 Hari" },
        { id: "sf-k12gb", name: "Unlimited Nonstop 12 GB", price: 50000, type: "kuota", period: "30 Hari", description: "12GB Utama + Anti Sedot Pulsa", tag: "HOT" },
      ],
    },
  ],
};