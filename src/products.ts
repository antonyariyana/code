export const productCategories = [
  "Apparel",
  "Footwear",
  "Jewelry",
  "Furniture & Lighting",
  "Collectibles & Media",
] as const;

export type ProductCategory = (typeof productCategories)[number];
export type Availability = "available" | "sold-out" | "unknown";

export interface ProductOption {
  label: string;
  availability?: "available" | "sold-out";
  quantityRemaining?: number;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: ProductCategory;
  image?: {
    src: string;
    alt: string;
    sourceUrl: string;
  };
  subcategory?: string;
  price: { amount: number | null; currency: "CAD" | null };
  originalPrice?: { amount: number; currency: "CAD" };
  discountPercentage?: number;
  specifications: string[];
  condition: string | null;
  options: ProductOption[];
  availability: Availability;
  description: string;
  sizeChart?: {
    size: string;
    waistHalfCm: number;
    inseamCm: number;
    legOpeningCm: number;
  }[];
  includedFilms?: string[];
}

export const products: Product[] = [
  {
    id: "visvim-varsity-jacket-0126205013012",
    title: "Men's Varsity Jacket Navy",
    brand: "Visvim",
    category: "Apparel",
    image: {
      src: "/images/store/visvim-varsity-jacket.jpg",
      alt: "Visvim men's navy varsity jacket with cream leather sleeves",
      sourceUrl:
        "https://nomadshop.net/cdn/shop/files/261015_Nomad_1277.jpg?crop=center&height=2614&v=1792434247&width=1800",
    },
    subcategory: "Outerwear",
    price: { amount: 5720, currency: "CAD" },
    specifications: [
      "Style 0126205013012",
      "Navy wool body with contrasting cream leather sleeves",
      "Rib-knit striped collar, cuffs, and hem",
      "Snap-button front closure",
      "Two front welt pockets and interior pockets",
      "Embroidered Visvim detailing and custom hardware",
      "Made in Japan",
      "Model is 6'2\", 190 lb, wearing size 3",
    ],
    condition: null,
    options: [{ label: "Size 2" }, { label: "Size 3" }],
    availability: "unknown",
    description:
      "A navy wool varsity jacket with cream leather sleeves, striped rib-knit trim, and embroidered Visvim detailing.",
  },
  {
    id: "ssstein-super-fine-wool-milled-knit-hood-jacket",
    title: "Super Fine Wool Milled Knit Hood Jacket Grey",
    brand: "SSSTEIN",
    category: "Apparel",
    image: {
      src: "/images/store/ssstein-hood-jacket.jpg",
      alt: "Grey SSSTEIN Super Fine Wool Milled Knit Hood Jacket",
      sourceUrl:
        "https://cdn.shopify.com/s/files/1/0051/7042/files/ssstein-Super-Fine-Wool-Milled-Knit-Hood-Jacket-Grey-1.jpg?v=1795106730",
    },
    subcategory: "Outerwear",
    price: { amount: 1330, currency: "CAD" },
    specifications: [
      "Style ST.1638",
      "100% Uruguayan merino wool with ultra-fine 15.5-micron fibers",
      "Regular fit",
      "Front zip closure",
      "Split kangaroo hand pockets",
      "Ribbed hem and cuffs",
      "Made in Japan",
      "Model is 5'11\" / 180 cm, 175 lb, wearing size M",
    ],
    condition: null,
    options: [{ label: "Size S" }, { label: "Size M" }, { label: "Size L" }],
    availability: "unknown",
    description:
      "A grey hood jacket in ultra-fine Uruguayan merino wool, finished with a front zip, split kangaroo pockets, and ribbed trims.",
  },
  {
    id: "levis-vintage-clothing-1933-501-one-wash",
    title: "LVC 1933 501® One Wash",
    brand: "Levi's Vintage Clothing",
    category: "Apparel",
    image: {
      src: "/images/store/levis-lvc-1933-501.jpg",
      alt: "Levi's Vintage Clothing LVC 1933 501 One Wash jeans",
      sourceUrl:
        "https://cdn.shopify.com/s/files/1/0051/7042/files/Levi_s-LVC-1933-501_-One-Wash-1.jpg?v=1773250530",
    },
    subcategory: "Denim",
    price: { amount: 405, currency: "CAD" },
    specifications: [
      "One-wash treatment, five-pocket styling, mid-rise, and straight leg",
      "Suspender buttons and adjustable back cinch",
      "Button fly, contrast stitching, branded metal buttons and rivets",
      "Two Horse Pull / “This Is A Pair Of Levi's®” leather patch, Guarantee Ticket back-pocket detail, and National Recovery Act label",
      "Made in Japan",
      "Model is 6'2\" / 187 cm, 150 lb / 68 kg, wearing size 32",
      "Approximate measurements in cm are listed in the size chart",
    ],
    condition: "New / Retail stock",
    options: ["29", "30", "31", "32", "34", "36", "38"].map((size) => ({
      label: `Waist ${size}`,
    })),
    availability: "unknown",
    description:
      "A faithful reproduction of the Depression-era 1933 501®, with belt loops, a back cinch, suspender buttons, a straight-leg silhouette, and a gentle one-wash finish.",
    sizeChart: [
      { size: "29", waistHalfCm: 37.5, inseamCm: 85, legOpeningCm: 21.5 },
      { size: "30", waistHalfCm: 39, inseamCm: 85, legOpeningCm: 22 },
      { size: "31", waistHalfCm: 40.25, inseamCm: 85, legOpeningCm: 22.5 },
      { size: "32", waistHalfCm: 41.5, inseamCm: 85, legOpeningCm: 23 },
      { size: "34", waistHalfCm: 44, inseamCm: 85, legOpeningCm: 24 },
      { size: "36", waistHalfCm: 46.5, inseamCm: 85, legOpeningCm: 25 },
      { size: "38", waistHalfCm: 49, inseamCm: 85, legOpeningCm: 25 },
    ],
  },
  {
    id: "levis-blue-tab-1980s-501-original-selvedge",
    title: "Blue 1980s 501 Original Selvedge Jeans",
    brand: "Levi's Blue Tab",
    category: "Apparel",
    subcategory: "Denim",
    price: { amount: 500, currency: "CAD" },
    originalPrice: { amount: 610, currency: "CAD" },
    discountPercentage: 18,
    specifications: [
      "SKU 262468M186055; supplier color Atlanticus",
      "100% cotton non-stretch selvedge denim",
      "Fading and whiskering throughout",
      "Straight leg, mid-rise, belt loops, and five-pocket styling",
      "Button fly, logo patch at back waist, and blue logo flag at back pocket",
      "Yellow contrast stitching",
      "Made in Japan",
      "Model is 6'1\", wearing size 32",
    ],
    condition: "New / Retail stock (sale item)",
    options: [
      { label: "Waist 28", availability: "sold-out" },
      { label: "Waist 29", availability: "sold-out" },
      { label: "Waist 30", availability: "available", quantityRemaining: 1 },
      { label: "Waist 31", availability: "sold-out" },
      { label: "Waist 32", availability: "available", quantityRemaining: 2 },
      { label: "Waist 33", availability: "available", quantityRemaining: 1 },
      { label: "Waist 34", availability: "available", quantityRemaining: 4 },
      { label: "Waist 36", availability: "available", quantityRemaining: 2 },
      { label: "Waist 38", availability: "sold-out" },
    ],
    availability: "available",
    description:
      "Non-stretch 1980s-inspired 501 original selvedge denim in Atlanticus wash, with fading, whiskering, and yellow contrast stitching.",
  },
  {
    id: "chrome-hearts-baby-fat-pendant",
    title: "Baby Fat Pendant (Pendant Only)",
    brand: "Chrome Hearts",
    category: "Jewelry",
    image: {
      src: "/images/store/chrome-hearts-baby-fat.jpg",
      alt: "Chrome Hearts Baby Fat sterling silver pendant",
      sourceUrl: "https://www.kenshi.ca/cdn/shop/files/Rinka_1080x.png?v=1776476496",
    },
    price: { amount: 2000, currency: "CAD" },
    specifications: [
      ".925 sterling silver",
      "Iconic cross silhouette",
      "Pendant only; chain not included",
    ],
    condition: "New with original packaging",
    options: [{ label: "One size · pendant only" }],
    availability: "unknown",
    description:
      "The Chrome Hearts Baby Fat cross pendant, crafted in sterling silver and sold with original packaging. Chain not included.",
  },
  {
    id: "prada-americas-cup-sneakers-4e3400",
    title: "Patent Leather and Technical Fabric Prada America's Cup Sneakers",
    brand: "Prada",
    category: "Footwear",
    image: {
      src: "/images/store/prada-americas-cup.jpg",
      alt: "Prada America's Cup sneaker in royal blue and silver",
      sourceUrl:
        "https://www.prada.com/content/dam/pradabkg_products/4/4E3/4E3400/ASZF0FJT/4E3400_ASZ_F0FJT_F_G000_SLR.jpg/_jcr_content/renditions/cq5dam.web.hebebed.1200.1200.jpg",
    },
    price: { amount: 1390, currency: "CAD" },
    specifications: [
      "Style 4E3400_ASZ_F0FJT_F_G000",
      "Royal Blue / Silver",
      "Low-top sneaker combining high-shine patent leather and technical bike fabric",
      "Prada Linea Rossa detailing",
      "Lace-up closure",
      "Multiple colorways and sizes are listed on the product page",
    ],
    condition: "New / Retail stock",
    options: [{ label: "Royal Blue / Silver · size options not supplied" }],
    availability: "unknown",
    description:
      "Royal Blue and Silver America's Cup low-top sneakers combining patent leather with technical fabric and Prada Linea Rossa detailing.",
  },
  {
    id: "criterion-collection-cc40",
    title: "CC40 (49-Blu-ray Special Edition Box Set)",
    brand: "The Criterion Collection",
    category: "Collectibles & Media",
    price: { amount: null, currency: null },
    specifications: [
      "49-Blu-ray special edition box set",
      "Digital restorations of all 40 films",
      "Hundreds of hours of supplemental features",
      "Alternate soundtracks and dubbed tracks",
      "Audio commentaries, documentaries, making-of programs, and cast and crew interviews",
      "Outtakes, deleted scenes, trailers, and TV materials",
    ],
    condition: null,
    options: [{ label: "49-Blu-ray box set" }],
    availability: "unknown",
    description:
      "A 49-Blu-ray special edition gathering 40 films with digital restorations and extensive supplemental material.",
    includedFilms: [
      "The Night of the Hunter (1955)",
      "Pickpocket (1959)",
      "Sweet Smell of Success (1957)",
      "On the Waterfront (1954)",
      "Do the Right Thing (1989)",
      "Ratcatcher (1999)",
      "Sunday Bloody Sunday (1971)",
      "Mirror (1975)",
      "Barry Lyndon (1975)",
      "Safe (1995)",
      "Seconds (1966)",
      "His Girl Friday (1940)",
      "Mishima: A Life in Four Chapters (1985)",
      "Y tu mamá también (2001)",
      "My Own Private Idaho (1991)",
      "Love & Basketball (2000)",
      "Night of the Living Dead (1968)",
      "Ace in the Hole (1951)",
      "3 Women (1977)",
      "The Red Shoes (1948)",
      "Down by Law (1986)",
      "La Ciénaga (2001)",
      "Wanda (1970)",
      "House (1977)",
      "Sullivan's Travels (1941)",
      "The Battle of Algiers (1966)",
      "A Woman Under the Influence (1974)",
      "Cléo from 5 to 7 (1962)",
      "Persona (1966)",
      "In the Mood for Love (2000)",
    ],
  },
  {
    id: "kalustekiila-rosewood-leather-loveseat",
    title: "Rosewood & Leather Loveseat by Kalustekiila, Finland",
    brand: "Kalustekiila (Finland)",
    category: "Furniture & Lighting",
    price: { amount: 1695, currency: "CAD" },
    specifications: [
      "ID 42045171",
      "Dimensions: 59\" W × 32\" D × 29\" H",
      "Seat height: 16\"",
      "Finnish rosewood frame with leather upholstery and cushions",
    ],
    condition: "Vintage — Very Good, light wear",
    options: [{ label: "One-of-a-kind · single piece" }],
    availability: "unknown",
    description:
      "A mid-century modern Finnish rosewood and leather loveseat in very good vintage condition, with light wear.",
  },
  {
    id: "svend-aage-holm-sorensen-fishing-pole-floor-lamp",
    title: "'Fishing Pole' Floor Lamp by Svend Aage Holm Sørensen, Denmark",
    brand: "Svend Aage Holm Sørensen (Denmark)",
    category: "Furniture & Lighting",
    price: { amount: null, currency: null },
    specifications: [
      "ID 20935155",
      "Dimensions: 36\" W × 18\" D × 62\" H",
      "Mid-century Danish arched floor lamp design",
      "Marked SOLD",
    ],
    condition: "Vintage — Very Good, light wear",
    options: [{ label: "One-of-a-kind · sold / unavailable", availability: "sold-out" }],
    availability: "sold-out",
    description:
      "A mid-century Danish 'Fishing Pole' floor lamp in very good vintage condition, with light wear. Currently sold out.",
  },
];
