export const ASSET = "/assets/";

export const siteImages = {
  logo: `${ASSET}siloti_logo_clean.png`,
  desktopBanners: [
    `${ASSET}banner_01_user_uploaded.png`,
    `${ASSET}banner_02_enhanced.jpg`,
    `${ASSET}banner_03_enhanced.jpg`,
  ],
  mobileBanners: [
    `${ASSET}mobile_banner_01.jpg`,
    `${ASSET}mobile_banner_02.jpg`,
    `${ASSET}mobile_banner_03.jpg`,
  ],
  turmeric: `${ASSET}pack_06.png`,
  coriander: `${ASSET}coriander_100_front_transparent.png`,
  chilli: `${ASSET}pack_18.png`,
  pepper: `${ASSET}black_pepper_100_front_transparent.png`,
  quality: `${ASSET}original_29.jpg`,
  about: `${ASSET}about_us_new_original.jpeg`,
  story: `${ASSET}our_story_user_image.png`,
  philosophy: `${ASSET}original_31.jpg`,
  upiQr: `${ASSET}siloti_original_upi_qr.png`,
};

export type SpiceSize = {
  label: string;
  mrp: number;
  images: string[];
};

export type SpiceProduct = {
  id: string;
  name: string;
  hindi: string;
  description: string;
  cardImage: string;
  report?: string;
  sizes: SpiceSize[];
};

export const products: SpiceProduct[] = [
  {
    id: "turmeric",
    name: "Turmeric Powder",
    hindi: "Haldi Powder",
    description: "Add a natural golden touch to your everyday cooking with Siloti Turmeric Powder. Carefully sourced and hygienically processed, it brings authentic flavour and vibrant colour to your favourite Indian dishes.",
    cardImage: siteImages.turmeric,
    report: "turmeric_original_test_report.pdf",
    sizes: [
      { label: "100 g", mrp: 48, images: ["original_04.jpg", "original_05.jpg", "pack_06.png", "pack_07.png"] },
      { label: "200 g", mrp: 95, images: ["original_11.jpg", "original_10.jpg", "original_08.jpg", "pack_07.png"] },
    ],
  },
  {
    id: "coriander",
    name: "Coriander Powder",
    hindi: "Dhaniya Powder",
    description: "Bring warmth and earthy flavour to your kitchen with Siloti Coriander Powder. Made from carefully sourced coriander seeds and hygienically processed, it adds authentic taste and aroma to everyday Indian meals.",
    cardImage: siteImages.coriander,
    report: "coriander_original_test_report.pdf",
    sizes: [
      { label: "100 g", mrp: 46, images: ["coriander_100_front_transparent.png", "coriander_100_back_transparent.png"] },
      { label: "200 g", mrp: 90, images: ["user_supplied_43_no_white_frame.png", "coriander_200_front_transparent.png", "coriander_200_back_transparent.png"] },
    ],
  },
  {
    id: "chilli",
    name: "Red Chilli Powder",
    hindi: "Lal Mirch Powder",
    description: "Siloti Red Chilli Powder brings vibrant colour, authentic flavour, and a delicious touch of heat to your everyday meals. Carefully sourced, hygienically processed, and packed with care, it is your everyday companion for flavourful Indian cooking.",
    cardImage: siteImages.chilli,
    report: "chilli_original_test_report.pdf",
    sizes: [
      { label: "100 g", mrp: 67, images: ["pack_18.png", "original_19.jpg", "original_20.jpg"] },
      { label: "200 g", mrp: 132, images: ["original_23.jpg", "red_chilli_200g_back_transparent.png", "original_21.jpg"] },
    ],
  },
  {
    id: "pepper",
    name: "Black Pepper Powder",
    hindi: "Kali Mirch Powder",
    description: "Add a bold, peppery kick to your favourite dishes with Siloti Black Pepper Powder. Carefully sourced and hygienically processed, it brings distinctive flavour and aromatic warmth to everyday cooking.",
    cardImage: siteImages.pepper,
    sizes: [
      { label: "100 g", mrp: 182, images: ["black_pepper_100_front_transparent.png", "black_pepper_100_back_transparent.png", "user_supplied_42_no_white_frame.png"] },
    ],
  },
];

export const reportLinks = [
  { name: "Turmeric Test Report", file: "turmeric_original_test_report.pdf" },
  { name: "Coriander Test Report", file: "coriander_original_test_report.pdf" },
  { name: "Chilli Test Report", file: "chilli_original_test_report.pdf" },
  { name: "Black Pepper Test Report", file: "black_pepper_powder_EQNX_001_FT_26_10_12545.pdf" },
];

export const reasons = [
  ["Strong Purity & Quality Positioning", "A brand built around thoughtful sourcing, careful processing and quality assurance."],
  ["Backed by Industry Experience", "Supported by Ally Design Studio’s extensive experience in international sourcing, product development and quality management."],
  ["Expertise in Sourcing & Quality Control", "Established sourcing practices and quality-focused processes that bring greater attention to product selection, consistency and standards."],
  ["Attractive Packaging", "Designed to create visibility and appeal on retail shelves."],
  ["Product-Specific Quality Documentation", "Test certificates available for the products for which reports are provided, supporting transparency and customer confidence."],
  ["Everyday-Use Spices", "A focused portfolio of essential spices for daily cooking."],
  ["Competitive Price Points", "Pricing structured to support both consumer accessibility and retail business potential."],
  ["Retailer Visibility Support", "Product creatives, promotional material and brand communication support."],
  ["Opportunity for Repeat Purchase", "Everyday-use products with the potential to build long-term customer relationships."],
];

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#spices" },
  { label: "About Us", href: "#about" },
  { label: "Why Siloti", href: "#why" },
  { label: "Contact Us", href: "#contact" },
  { label: "Quality & Testing", href: "#quality" },
  { label: "Blog", href: "#blog" },
];

export const customerReviews = [
  { text: "I recently tried Siloti spices and really liked the quality. They are fresh, have a nice aroma and add good flavour to everyday cooking. Definitely worth trying!", author: "Sumitra Devi" },
  { text: "Quality is very good. As soon as I opened the packet, the aroma of turmeric I felt was wonderful.", author: "Rahul Garg" },
  { text: "Loved the natural colour and fresh aroma. Feels like good quality homemade haldi.", author: "Pooja" },
];

export const blogPosts = [
  {
    date: "27 October 2026",
    title: "Is Your Food Really Hygienic? Think Beyond Your Kitchen",
    subtitle: "Because good food begins with good ingredients.",
    sections: [
      ["", "We all care about hygiene in our kitchens. We wash our vegetables, clean our utensils, maintain our cooking surfaces and take every possible step to prepare safe, wholesome meals for our families."],
      ["", "But have you ever stopped to think about the spices you add to your food every day? Where do they come from? How are they selected? How are they processed, stored and packed before reaching your kitchen? These are questions we don't always ask."],
      ["Purity Begins Before Cooking", "Spices are an essential part of Indian cooking. A pinch of turmeric, a spoonful of coriander or a little red chilli powder can transform an ordinary dish into something special. From raw spice selection to processing, quality testing and packaging, every stage matters."],
      ["Why Raw Material Quality Matters", "Thoughtful raw material selection helps preserve a spice's natural aroma, flavour and colour. Hygienic handling and quality testing add further care."],
      ["The Thought Behind Siloti", "We believe quality should begin with the ingredients themselves. At Siloti, our focus is on carefully selected raw materials, hygienic processing, quality testing and responsible packaging. Siloti — हर चुटकी में शुद्धता."],
    ],
  },
  {
    date: "8 November 2026",
    title: "Not All Turmeric Is the Same: What Makes Good-Quality Haldi?",
    subtitle: "A little knowledge can make everyday spice choices more thoughtful.",
    sections: [
      ["", "Turmeric is a familiar ingredient in Indian kitchens. From everyday dal and sabzi to traditional family recipes, its warm aroma and golden colour are part of our cooking traditions. But have you wondered why one turmeric powder looks different from another?"],
      ["Colour Isn't the Whole Story", "Natural turmeric can vary in colour depending on its variety, growing conditions and processing. A brighter yellow shade does not automatically mean better quality. Aroma, freshness and appropriate quality checks matter too."],
      ["What Is Curcumin?", "Curcumin is a naturally occurring compound found in turmeric that contributes to its characteristic yellow colour. Its level can vary across turmeric varieties and batches, so colour alone cannot reliably tell you the curcumin content."],
      ["From Raw Turmeric to Your Kitchen", "Cleaning, drying, grinding, storage and packaging all influence the finished spice. Protecting turmeric powder from excess moisture, heat and sunlight also helps maintain its quality at home."],
      ["Why Testing Matters", "Testing helps assess specific quality parameters rather than relying only on appearance. Think about the raw material, how the spice is handled, and the information available about its quality."],
    ],
  },
];
