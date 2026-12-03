export type CategoryAttribute = {
  categoryId: string;
  attributeName: string;
  isRequired: boolean;
  pool: string[];
};

export const mockCategoryAttributes: CategoryAttribute[] = [
  // Abrasive & Finishing Products  [cat-abrasive-and-finishing-products]
  {
    categoryId: "cat-abrasive-and-finishing-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-abrasive-and-finishing-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-abrasive-and-finishing-products",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-abrasive-and-finishing-products",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-abrasive-and-finishing-products",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Accessories & Supplies  [cat-accessories-and-supplies]
  {
    categoryId: "cat-accessories-and-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-accessories-and-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-accessories-and-supplies",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-accessories-and-supplies",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-accessories-and-supplies",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Additive Manufacturing Products  [cat-additive-manufacturing-products]
  {
    categoryId: "cat-additive-manufacturing-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-additive-manufacturing-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-additive-manufacturing-products",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-additive-manufacturing-products",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-additive-manufacturing-products",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Arts & Crafts Supplies  [cat-arts-and-crafts-supplies]
  {
    categoryId: "cat-arts-and-crafts-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-arts-and-crafts-supplies",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-arts-and-crafts-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-arts-and-crafts-supplies",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-arts-and-crafts-supplies",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Arts, Crafts & Sewing Storage  [cat-arts-crafts-and-sewing-storage]
  {
    categoryId: "cat-arts-crafts-and-sewing-storage",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-arts-crafts-and-sewing-storage",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-arts-crafts-and-sewing-storage",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-arts-crafts-and-sewing-storage",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-arts-crafts-and-sewing-storage",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Automotive Enthusiast Merchandise  [cat-automotive-enthusiast-merchandise]
  {
    categoryId: "cat-automotive-enthusiast-merchandise",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-enthusiast-merchandise",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-enthusiast-merchandise",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-enthusiast-merchandise",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-enthusiast-merchandise",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Automotive Exterior Accessories  [cat-automotive-exterior-accessories]
  {
    categoryId: "cat-automotive-exterior-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-exterior-accessories",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-exterior-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-exterior-accessories",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-exterior-accessories",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Automotive Interior Accessories  [cat-automotive-interior-accessories]
  {
    categoryId: "cat-automotive-interior-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-interior-accessories",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-interior-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-interior-accessories",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-interior-accessories",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Automotive Paint & Paint Supplies  [cat-automotive-paint-and-paint-supplies]
  {
    categoryId: "cat-automotive-paint-and-paint-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-paint-and-paint-supplies",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-paint-and-paint-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-paint-and-paint-supplies",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-paint-and-paint-supplies",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Automotive Performance Parts & Accessories  [cat-automotive-performance-parts-and-accessories]
  {
    categoryId: "cat-automotive-performance-parts-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-performance-parts-and-accessories",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-performance-parts-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-performance-parts-and-accessories",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-performance-parts-and-accessories",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Automotive Replacement Parts  [cat-automotive-replacement-parts]
  {
    categoryId: "cat-automotive-replacement-parts",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-replacement-parts",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-replacement-parts",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-replacement-parts",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-replacement-parts",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Automotive Tires & Wheels  [cat-automotive-tires-and-wheels]
  {
    categoryId: "cat-automotive-tires-and-wheels",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-tires-and-wheels",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-tires-and-wheels",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-tires-and-wheels",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-tires-and-wheels",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Automotive Tools & Equipment  [cat-automotive-tools-and-equipment]
  {
    categoryId: "cat-automotive-tools-and-equipment",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-automotive-tools-and-equipment",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-automotive-tools-and-equipment",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-automotive-tools-and-equipment",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-automotive-tools-and-equipment",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Baby  [cat-baby]
  {
    categoryId: "cat-baby",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby Activity & Entertainment Products  [cat-baby-activity-and-entertainment-products]
  {
    categoryId: "cat-baby-activity-and-entertainment-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-activity-and-entertainment-products",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-activity-and-entertainment-products",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-activity-and-entertainment-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-activity-and-entertainment-products",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby & Child Care Products  [cat-baby-and-child-care-products]
  {
    categoryId: "cat-baby-and-child-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-baby-and-child-care-products",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-baby-and-child-care-products",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-baby-and-child-care-products",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-baby-and-child-care-products",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Baby & Toddler Feeding Supplies  [cat-baby-and-toddler-feeding-supplies]
  {
    categoryId: "cat-baby-and-toddler-feeding-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-and-toddler-feeding-supplies",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-and-toddler-feeding-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-and-toddler-feeding-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-and-toddler-feeding-supplies",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby & Toddler Toys  [cat-baby-and-toddler-toys]
  {
    categoryId: "cat-baby-and-toddler-toys",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-and-toddler-toys",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-baby-and-toddler-toys",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-baby-and-toddler-toys",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-baby-and-toddler-toys",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Baby Boys' Clothing & Shoes  [cat-baby-boys-clothing-and-shoes]
  {
    categoryId: "cat-baby-boys-clothing-and-shoes",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-boys-clothing-and-shoes",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-baby-boys-clothing-and-shoes",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-baby-boys-clothing-and-shoes",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-baby-boys-clothing-and-shoes",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Baby Care Products  [cat-baby-care-products]
  {
    categoryId: "cat-baby-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-care-products",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-care-products",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-care-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-care-products",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby Diapering Products  [cat-baby-diapering-products]
  {
    categoryId: "cat-baby-diapering-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-diapering-products",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-diapering-products",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-diapering-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-diapering-products",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby Gifts  [cat-baby-gifts]
  {
    categoryId: "cat-baby-gifts",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-gifts",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-gifts",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-gifts",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-gifts",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby Girls' Clothing & Shoes  [cat-baby-girls-clothing-and-shoes]
  {
    categoryId: "cat-baby-girls-clothing-and-shoes",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-girls-clothing-and-shoes",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-baby-girls-clothing-and-shoes",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-baby-girls-clothing-and-shoes",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-baby-girls-clothing-and-shoes",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Baby Safety Products  [cat-baby-safety-products]
  {
    categoryId: "cat-baby-safety-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-safety-products",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-safety-products",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-safety-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-safety-products",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby Stationery  [cat-baby-stationery]
  {
    categoryId: "cat-baby-stationery",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-stationery",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-stationery",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-stationery",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-stationery",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby Strollers & Accessories  [cat-baby-strollers-and-accessories]
  {
    categoryId: "cat-baby-strollers-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-strollers-and-accessories",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-strollers-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-strollers-and-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-strollers-and-accessories",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Baby Travel Gear  [cat-baby-travel-gear]
  {
    categoryId: "cat-baby-travel-gear",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-baby-travel-gear",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-baby-travel-gear",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-baby-travel-gear",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-baby-travel-gear",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Backpacks  [cat-backpacks]
  {
    categoryId: "cat-backpacks",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-backpacks",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-backpacks",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-backpacks",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-backpacks",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Bath Products  [cat-bath-products]
  {
    categoryId: "cat-bath-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Rubbermaid", "OXO", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-bath-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Plastic", "Stainless Steel", "Wood", "Glass", "Fabric"],
  },
  {
    categoryId: "cat-bath-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Clear", "Multicolor"],
  },
  {
    categoryId: "cat-bath-products",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },
  {
    categoryId: "cat-bath-products",
    attributeName: "Usage Type",
    isRequired: true,
    pool: ["Indoor Use", "Outdoor Use", "Indoor/Outdoor"],
  },

  // Beading & Jewelry Making  [cat-beading-and-jewelry-making]
  {
    categoryId: "cat-beading-and-jewelry-making",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-beading-and-jewelry-making",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-beading-and-jewelry-making",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-beading-and-jewelry-making",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-beading-and-jewelry-making",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Beauty & Personal Care  [cat-beauty-and-personal-care]
  {
    categoryId: "cat-beauty-and-personal-care",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-beauty-and-personal-care",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-beauty-and-personal-care",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-beauty-and-personal-care",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-beauty-and-personal-care",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Beauty Tools & Accessories  [cat-beauty-tools-and-accessories]
  {
    categoryId: "cat-beauty-tools-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-beauty-tools-and-accessories",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-beauty-tools-and-accessories",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-beauty-tools-and-accessories",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-beauty-tools-and-accessories",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Bedding  [cat-bedding]
  {
    categoryId: "cat-bedding",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Threshold", "Better Homes", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-bedding",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Ceramic", "Wood", "Glass", "Metal"],
  },
  {
    categoryId: "cat-bedding",
    attributeName: "Color",
    isRequired: true,
    pool: ["White", "Beige", "Grey", "Multicolor", "Black"],
  },
  {
    categoryId: "cat-bedding",
    attributeName: "Theme",
    isRequired: false,
    pool: ["Modern", "Rustic", "Seasonal", "Minimalist", "Classic"],
  },
  {
    categoryId: "cat-bedding",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },

  // Boys' Accessories  [cat-boys-accessories]
  {
    categoryId: "cat-boys-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil Kids", "Timex", "Casio", "Generic Brand", "Disney"],
  },
  {
    categoryId: "cat-boys-accessories",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Stainless Steel",
      "Silicone",
      "Plastic",
      "Sterling Silver",
      "Fabric Strap",
    ],
  },
  {
    categoryId: "cat-boys-accessories",
    attributeName: "Type",
    isRequired: true,
    pool: [
      "Bracelet",
      "Necklace",
      "Ring",
      "Watch",
      "Earrings",
      "Hair Accessory",
    ],
  },
  {
    categoryId: "cat-boys-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["Silver", "Gold", "Pink", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-boys-accessories",
    attributeName: "Occasion",
    isRequired: false,
    pool: ["Everyday", "Birthday", "Party", "School"],
  },

  // Boys' Clothing  [cat-boys-clothing]
  {
    categoryId: "cat-boys-clothing",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-boys-clothing",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-boys-clothing",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-boys-clothing",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-boys-clothing",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Boys' Jewelry  [cat-boys-jewelry]
  {
    categoryId: "cat-boys-jewelry",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil Kids", "Timex", "Casio", "Generic Brand", "Disney"],
  },
  {
    categoryId: "cat-boys-jewelry",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Stainless Steel",
      "Silicone",
      "Plastic",
      "Sterling Silver",
      "Fabric Strap",
    ],
  },
  {
    categoryId: "cat-boys-jewelry",
    attributeName: "Type",
    isRequired: true,
    pool: [
      "Bracelet",
      "Necklace",
      "Ring",
      "Watch",
      "Earrings",
      "Hair Accessory",
    ],
  },
  {
    categoryId: "cat-boys-jewelry",
    attributeName: "Color",
    isRequired: false,
    pool: ["Silver", "Gold", "Pink", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-boys-jewelry",
    attributeName: "Occasion",
    isRequired: false,
    pool: ["Everyday", "Birthday", "Party", "School"],
  },

  // Boys' School Uniforms  [cat-boys-school-uniforms]
  {
    categoryId: "cat-boys-school-uniforms",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-boys-school-uniforms",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-boys-school-uniforms",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-boys-school-uniforms",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-boys-school-uniforms",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Boys' Shoes  [cat-boys-shoes]
  {
    categoryId: "cat-boys-shoes",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Nike",
      "Adidas",
      "Skechers",
      "New Balance",
      "Crocs",
      "Puma",
      "Vans",
    ],
  },
  {
    categoryId: "cat-boys-shoes",
    attributeName: "Shoe Size",
    isRequired: true,
    pool: ["5", "6", "7", "8", "9", "10", "11", "12", "13"],
  },
  {
    categoryId: "cat-boys-shoes",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Brown", "Navy", "Grey", "Red", "Pink"],
  },
  {
    categoryId: "cat-boys-shoes",
    attributeName: "Material",
    isRequired: false,
    pool: ["Leather", "Canvas", "Mesh", "Synthetic", "Suede"],
  },
  {
    categoryId: "cat-boys-shoes",
    attributeName: "Shoe Type",
    isRequired: true,
    pool: [
      "Sneakers",
      "Sandals",
      "Boots",
      "Slip-On",
      "Athletic",
      "Dress Shoes",
    ],
  },

  // Boys' Watches  [cat-boys-watches]
  {
    categoryId: "cat-boys-watches",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil Kids", "Timex", "Casio", "Generic Brand", "Disney"],
  },
  {
    categoryId: "cat-boys-watches",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Stainless Steel",
      "Silicone",
      "Plastic",
      "Sterling Silver",
      "Fabric Strap",
    ],
  },
  {
    categoryId: "cat-boys-watches",
    attributeName: "Type",
    isRequired: true,
    pool: [
      "Bracelet",
      "Necklace",
      "Ring",
      "Watch",
      "Earrings",
      "Hair Accessory",
    ],
  },
  {
    categoryId: "cat-boys-watches",
    attributeName: "Color",
    isRequired: false,
    pool: ["Silver", "Gold", "Pink", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-boys-watches",
    attributeName: "Occasion",
    isRequired: false,
    pool: ["Everyday", "Birthday", "Party", "School"],
  },

  // Building Supplies  [cat-building-supplies]
  {
    categoryId: "cat-building-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-building-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-building-supplies",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-building-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-building-supplies",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Building Toys  [cat-building-toys]
  {
    categoryId: "cat-building-toys",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-building-toys",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-building-toys",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-building-toys",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-building-toys",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Camera & Photo  [cat-camera-and-photo]
  {
    categoryId: "cat-camera-and-photo",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-camera-and-photo",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-camera-and-photo",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-camera-and-photo",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-camera-and-photo",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Car Care  [cat-car-care]
  {
    categoryId: "cat-car-care",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-car-care",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-car-care",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-car-care",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-car-care",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Car Electronics & Accessories  [cat-car-electronics-and-accessories]
  {
    categoryId: "cat-car-electronics-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-car-electronics-and-accessories",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-car-electronics-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-car-electronics-and-accessories",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-car-electronics-and-accessories",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Cat Supplies  [cat-cat-supplies]
  {
    categoryId: "cat-cat-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "cat-cat-supplies",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "cat-cat-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "cat-cat-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "cat-cat-supplies",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // Cell Phones & Accessories  [cat-cell-phones-and-accessories]
  {
    categoryId: "cat-cell-phones-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-cell-phones-and-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-cell-phones-and-accessories",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-cell-phones-and-accessories",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-cell-phones-and-accessories",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Child Safety Car Seats & Accessories  [cat-child-safety-car-seats-and-accessories]
  {
    categoryId: "cat-child-safety-car-seats-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-child-safety-car-seats-and-accessories",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-child-safety-car-seats-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-child-safety-car-seats-and-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-child-safety-car-seats-and-accessories",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Commercial Door Products  [cat-commercial-door-products]
  {
    categoryId: "cat-commercial-door-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-commercial-door-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-commercial-door-products",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-commercial-door-products",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-commercial-door-products",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Computer Components  [cat-computer-components]
  {
    categoryId: "cat-computer-components",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dell", "HP", "Lenovo", "Asus", "Intel", "AMD", "Generic Brand"],
  },
  {
    categoryId: "cat-computer-components",
    attributeName: "Processor",
    isRequired: true,
    pool: [
      "Intel Core i5",
      "Intel Core i7",
      "AMD Ryzen 5",
      "AMD Ryzen 7",
      "Intel Xeon",
    ],
  },
  {
    categoryId: "cat-computer-components",
    attributeName: "RAM",
    isRequired: true,
    pool: ["4 GB", "8 GB", "16 GB", "32 GB", "64 GB"],
  },
  {
    categoryId: "cat-computer-components",
    attributeName: "Storage Capacity",
    isRequired: false,
    pool: ["256 GB SSD", "512 GB SSD", "1 TB SSD", "1 TB HDD", "2 TB HDD"],
  },
  {
    categoryId: "cat-computer-components",
    attributeName: "Form Factor",
    isRequired: false,
    pool: ["Desktop Tower", "Rack Mount", "Mini PC", "All-in-One"],
  },

  // Computer External Components  [cat-computer-external-components]
  {
    categoryId: "cat-computer-external-components",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Logitech", "Anker", "Belkin", "TP-Link", "Generic Brand"],
  },
  {
    categoryId: "cat-computer-external-components",
    attributeName: "Compatibility",
    isRequired: true,
    pool: ["Universal", "Windows", "macOS", "iPad", "Android Tablet"],
  },
  {
    categoryId: "cat-computer-external-components",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-computer-external-components",
    attributeName: "Connectivity Type",
    isRequired: true,
    pool: ["USB-A", "USB-C", "Bluetooth", "Wi-Fi", "HDMI"],
  },
  {
    categoryId: "cat-computer-external-components",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Aluminum", "Silicone"],
  },

  // Computer Monitors  [cat-computer-monitors]
  {
    categoryId: "cat-computer-monitors",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Logitech", "Anker", "Belkin", "TP-Link", "Generic Brand"],
  },
  {
    categoryId: "cat-computer-monitors",
    attributeName: "Compatibility",
    isRequired: true,
    pool: ["Universal", "Windows", "macOS", "iPad", "Android Tablet"],
  },
  {
    categoryId: "cat-computer-monitors",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-computer-monitors",
    attributeName: "Connectivity Type",
    isRequired: true,
    pool: ["USB-A", "USB-C", "Bluetooth", "Wi-Fi", "HDMI"],
  },
  {
    categoryId: "cat-computer-monitors",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Aluminum", "Silicone"],
  },

  // Computer Networking  [cat-computer-networking]
  {
    categoryId: "cat-computer-networking",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Logitech", "Anker", "Belkin", "TP-Link", "Generic Brand"],
  },
  {
    categoryId: "cat-computer-networking",
    attributeName: "Compatibility",
    isRequired: true,
    pool: ["Universal", "Windows", "macOS", "iPad", "Android Tablet"],
  },
  {
    categoryId: "cat-computer-networking",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-computer-networking",
    attributeName: "Connectivity Type",
    isRequired: true,
    pool: ["USB-A", "USB-C", "Bluetooth", "Wi-Fi", "HDMI"],
  },
  {
    categoryId: "cat-computer-networking",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Aluminum", "Silicone"],
  },

  // Computer Servers  [cat-computer-servers]
  {
    categoryId: "cat-computer-servers",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dell", "HP", "Lenovo", "Asus", "Intel", "AMD", "Generic Brand"],
  },
  {
    categoryId: "cat-computer-servers",
    attributeName: "Processor",
    isRequired: true,
    pool: [
      "Intel Core i5",
      "Intel Core i7",
      "AMD Ryzen 5",
      "AMD Ryzen 7",
      "Intel Xeon",
    ],
  },
  {
    categoryId: "cat-computer-servers",
    attributeName: "RAM",
    isRequired: true,
    pool: ["4 GB", "8 GB", "16 GB", "32 GB", "64 GB"],
  },
  {
    categoryId: "cat-computer-servers",
    attributeName: "Storage Capacity",
    isRequired: false,
    pool: ["256 GB SSD", "512 GB SSD", "1 TB SSD", "1 TB HDD", "2 TB HDD"],
  },
  {
    categoryId: "cat-computer-servers",
    attributeName: "Form Factor",
    isRequired: false,
    pool: ["Desktop Tower", "Rack Mount", "Mini PC", "All-in-One"],
  },

  // Computers  [cat-computers]
  {
    categoryId: "cat-computers",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dell", "HP", "Lenovo", "Asus", "Intel", "AMD", "Generic Brand"],
  },
  {
    categoryId: "cat-computers",
    attributeName: "Processor",
    isRequired: true,
    pool: [
      "Intel Core i5",
      "Intel Core i7",
      "AMD Ryzen 5",
      "AMD Ryzen 7",
      "Intel Xeon",
    ],
  },
  {
    categoryId: "cat-computers",
    attributeName: "RAM",
    isRequired: true,
    pool: ["4 GB", "8 GB", "16 GB", "32 GB", "64 GB"],
  },
  {
    categoryId: "cat-computers",
    attributeName: "Storage Capacity",
    isRequired: false,
    pool: ["256 GB SSD", "512 GB SSD", "1 TB SSD", "1 TB HDD", "2 TB HDD"],
  },
  {
    categoryId: "cat-computers",
    attributeName: "Form Factor",
    isRequired: false,
    pool: ["Desktop Tower", "Rack Mount", "Mini PC", "All-in-One"],
  },

  // Computers & Tablets  [cat-computers-and-tablets]
  {
    categoryId: "cat-computers-and-tablets",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Logitech", "Anker", "Belkin", "TP-Link", "Generic Brand"],
  },
  {
    categoryId: "cat-computers-and-tablets",
    attributeName: "Compatibility",
    isRequired: true,
    pool: ["Universal", "Windows", "macOS", "iPad", "Android Tablet"],
  },
  {
    categoryId: "cat-computers-and-tablets",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-computers-and-tablets",
    attributeName: "Connectivity Type",
    isRequired: true,
    pool: ["USB-A", "USB-C", "Bluetooth", "Wi-Fi", "HDMI"],
  },
  {
    categoryId: "cat-computers-and-tablets",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Aluminum", "Silicone"],
  },

  // Craft & Hobby Fabric  [cat-craft-and-hobby-fabric]
  {
    categoryId: "cat-craft-and-hobby-fabric",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-craft-and-hobby-fabric",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-craft-and-hobby-fabric",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-craft-and-hobby-fabric",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-craft-and-hobby-fabric",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Craft Supplies & Materials  [cat-craft-supplies-and-materials]
  {
    categoryId: "cat-craft-supplies-and-materials",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-craft-supplies-and-materials",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-craft-supplies-and-materials",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-craft-supplies-and-materials",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-craft-supplies-and-materials",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Cutting Tools  [cat-cutting-tools]
  {
    categoryId: "cat-cutting-tools",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-cutting-tools",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-cutting-tools",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-cutting-tools",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-cutting-tools",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Data Storage  [cat-data-storage]
  {
    categoryId: "cat-data-storage",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dell", "HP", "Lenovo", "Asus", "Intel", "AMD", "Generic Brand"],
  },
  {
    categoryId: "cat-data-storage",
    attributeName: "Processor",
    isRequired: true,
    pool: [
      "Intel Core i5",
      "Intel Core i7",
      "AMD Ryzen 5",
      "AMD Ryzen 7",
      "Intel Xeon",
    ],
  },
  {
    categoryId: "cat-data-storage",
    attributeName: "RAM",
    isRequired: true,
    pool: ["4 GB", "8 GB", "16 GB", "32 GB", "64 GB"],
  },
  {
    categoryId: "cat-data-storage",
    attributeName: "Storage Capacity",
    isRequired: false,
    pool: ["256 GB SSD", "512 GB SSD", "1 TB SSD", "1 TB HDD", "2 TB HDD"],
  },
  {
    categoryId: "cat-data-storage",
    attributeName: "Form Factor",
    isRequired: false,
    pool: ["Desktop Tower", "Rack Mount", "Mini PC", "All-in-One"],
  },

  // Diet & Sports Nutrition  [cat-diet-and-sports-nutrition]
  {
    categoryId: "cat-diet-and-sports-nutrition",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-diet-and-sports-nutrition",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-diet-and-sports-nutrition",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-diet-and-sports-nutrition",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-diet-and-sports-nutrition",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Dog Supplies  [cat-dog-supplies]
  {
    categoryId: "cat-dog-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "cat-dog-supplies",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "cat-dog-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "cat-dog-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "cat-dog-supplies",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // Dolls & Accessories  [cat-dolls-and-accessories]
  {
    categoryId: "cat-dolls-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-dolls-and-accessories",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-dolls-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-dolls-and-accessories",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-dolls-and-accessories",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // eBook Readers & Accessories  [cat-ebook-readers-and-accessories]
  {
    categoryId: "cat-ebook-readers-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-ebook-readers-and-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-ebook-readers-and-accessories",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-ebook-readers-and-accessories",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-ebook-readers-and-accessories",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Electrical Equipment  [cat-electrical-equipment]
  {
    categoryId: "cat-electrical-equipment",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-electrical-equipment",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-electrical-equipment",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-electrical-equipment",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-electrical-equipment",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Electronic Components  [cat-electronic-components]
  {
    categoryId: "cat-electronic-components",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-electronic-components",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-electronic-components",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-electronic-components",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-electronic-components",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Fabric Decorating  [cat-fabric-decorating]
  {
    categoryId: "cat-fabric-decorating",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-fabric-decorating",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-fabric-decorating",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-fabric-decorating",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-fabric-decorating",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Fasteners  [cat-fasteners]
  {
    categoryId: "cat-fasteners",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-fasteners",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-fasteners",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-fasteners",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-fasteners",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Filtration  [cat-filtration]
  {
    categoryId: "cat-filtration",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-filtration",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-filtration",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-filtration",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-filtration",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Finger Toys  [cat-finger-toys]
  {
    categoryId: "cat-finger-toys",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-finger-toys",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-finger-toys",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-finger-toys",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-finger-toys",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Fish & Aquatic Pets  [cat-fish-and-aquatic-pets]
  {
    categoryId: "cat-fish-and-aquatic-pets",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "cat-fish-and-aquatic-pets",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "cat-fish-and-aquatic-pets",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "cat-fish-and-aquatic-pets",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "cat-fish-and-aquatic-pets",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // Food Service Equipment & Supplies  [cat-food-service-equipment-and-supplies]
  {
    categoryId: "cat-food-service-equipment-and-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-food-service-equipment-and-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-food-service-equipment-and-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-food-service-equipment-and-supplies",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-food-service-equipment-and-supplies",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Foot, Hand & Nail Care Products  [cat-foot-hand-and-nail-care-products]
  {
    categoryId: "cat-foot-hand-and-nail-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-foot-hand-and-nail-care-products",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-foot-hand-and-nail-care-products",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-foot-hand-and-nail-care-products",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-foot-hand-and-nail-care-products",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Furniture  [cat-furniture]
  {
    categoryId: "cat-furniture",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Ashley Furniture", "IKEA", "Wayfair Basics", "Generic Brand"],
  },
  {
    categoryId: "cat-furniture",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Solid Wood",
      "Engineered Wood",
      "Metal",
      "Upholstered Fabric",
      "Plastic",
    ],
  },
  {
    categoryId: "cat-furniture",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Brown", "Grey", "Natural Wood"],
  },
  {
    categoryId: "cat-furniture",
    attributeName: "Dimensions",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "Custom Size"],
  },
  {
    categoryId: "cat-furniture",
    attributeName: "Assembly Required",
    isRequired: false,
    pool: ["Yes", "No", "Partial Assembly"],
  },

  // Games & Accessories  [cat-games-and-accessories]
  {
    categoryId: "cat-games-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-games-and-accessories",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-games-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-games-and-accessories",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-games-and-accessories",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Garment Bags  [cat-garment-bags]
  {
    categoryId: "cat-garment-bags",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-garment-bags",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-garment-bags",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-garment-bags",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-garment-bags",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Gift Cards  [cat-gift-cards]
  {
    categoryId: "cat-gift-cards",
    attributeName: "Denomination",
    isRequired: true,
    pool: ["$10", "$25", "$50", "$100", "$200"],
  },
  {
    categoryId: "cat-gift-cards",
    attributeName: "Recipient Type",
    isRequired: true,
    pool: ["Anyone", "Him", "Her", "Kids", "Business"],
  },
  {
    categoryId: "cat-gift-cards",
    attributeName: "Delivery Method",
    isRequired: true,
    pool: ["Email", "Physical Mail", "Instant Digital", "Print at Home"],
  },
  {
    categoryId: "cat-gift-cards",
    attributeName: "Occasion",
    isRequired: false,
    pool: [
      "Birthday",
      "Thank You",
      "Congratulations",
      "Holiday",
      "No Occasion",
    ],
  },
  {
    categoryId: "cat-gift-cards",
    attributeName: "Design Theme",
    isRequired: false,
    pool: ["Classic", "Celebration", "Seasonal", "Minimalist"],
  },

  // Gift Wrapping Supplies  [cat-gift-wrapping-supplies]
  {
    categoryId: "cat-gift-wrapping-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-gift-wrapping-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-gift-wrapping-supplies",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-gift-wrapping-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-gift-wrapping-supplies",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Girls' Accessories  [cat-girls-accessories]
  {
    categoryId: "cat-girls-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil Kids", "Timex", "Casio", "Generic Brand", "Disney"],
  },
  {
    categoryId: "cat-girls-accessories",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Stainless Steel",
      "Silicone",
      "Plastic",
      "Sterling Silver",
      "Fabric Strap",
    ],
  },
  {
    categoryId: "cat-girls-accessories",
    attributeName: "Type",
    isRequired: true,
    pool: [
      "Bracelet",
      "Necklace",
      "Ring",
      "Watch",
      "Earrings",
      "Hair Accessory",
    ],
  },
  {
    categoryId: "cat-girls-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["Silver", "Gold", "Pink", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-girls-accessories",
    attributeName: "Occasion",
    isRequired: false,
    pool: ["Everyday", "Birthday", "Party", "School"],
  },

  // Girls' Clothing  [cat-girls-clothing]
  {
    categoryId: "cat-girls-clothing",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-girls-clothing",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-girls-clothing",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-girls-clothing",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-girls-clothing",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Girls' Jewelry  [cat-girls-jewelry]
  {
    categoryId: "cat-girls-jewelry",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil Kids", "Timex", "Casio", "Generic Brand", "Disney"],
  },
  {
    categoryId: "cat-girls-jewelry",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Stainless Steel",
      "Silicone",
      "Plastic",
      "Sterling Silver",
      "Fabric Strap",
    ],
  },
  {
    categoryId: "cat-girls-jewelry",
    attributeName: "Type",
    isRequired: true,
    pool: [
      "Bracelet",
      "Necklace",
      "Ring",
      "Watch",
      "Earrings",
      "Hair Accessory",
    ],
  },
  {
    categoryId: "cat-girls-jewelry",
    attributeName: "Color",
    isRequired: false,
    pool: ["Silver", "Gold", "Pink", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-girls-jewelry",
    attributeName: "Occasion",
    isRequired: false,
    pool: ["Everyday", "Birthday", "Party", "School"],
  },

  // Girls' School Uniforms  [cat-girls-school-uniforms]
  {
    categoryId: "cat-girls-school-uniforms",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-girls-school-uniforms",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-girls-school-uniforms",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-girls-school-uniforms",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-girls-school-uniforms",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Girls' Shoes  [cat-girls-shoes]
  {
    categoryId: "cat-girls-shoes",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Nike",
      "Adidas",
      "Skechers",
      "New Balance",
      "Crocs",
      "Puma",
      "Vans",
    ],
  },
  {
    categoryId: "cat-girls-shoes",
    attributeName: "Shoe Size",
    isRequired: true,
    pool: ["5", "6", "7", "8", "9", "10", "11", "12", "13"],
  },
  {
    categoryId: "cat-girls-shoes",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Brown", "Navy", "Grey", "Red", "Pink"],
  },
  {
    categoryId: "cat-girls-shoes",
    attributeName: "Material",
    isRequired: false,
    pool: ["Leather", "Canvas", "Mesh", "Synthetic", "Suede"],
  },
  {
    categoryId: "cat-girls-shoes",
    attributeName: "Shoe Type",
    isRequired: true,
    pool: [
      "Sneakers",
      "Sandals",
      "Boots",
      "Slip-On",
      "Athletic",
      "Dress Shoes",
    ],
  },

  // Girls' Watches  [cat-girls-watches]
  {
    categoryId: "cat-girls-watches",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil Kids", "Timex", "Casio", "Generic Brand", "Disney"],
  },
  {
    categoryId: "cat-girls-watches",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Stainless Steel",
      "Silicone",
      "Plastic",
      "Sterling Silver",
      "Fabric Strap",
    ],
  },
  {
    categoryId: "cat-girls-watches",
    attributeName: "Type",
    isRequired: true,
    pool: [
      "Bracelet",
      "Necklace",
      "Ring",
      "Watch",
      "Earrings",
      "Hair Accessory",
    ],
  },
  {
    categoryId: "cat-girls-watches",
    attributeName: "Color",
    isRequired: false,
    pool: ["Silver", "Gold", "Pink", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-girls-watches",
    attributeName: "Occasion",
    isRequired: false,
    pool: ["Everyday", "Birthday", "Party", "School"],
  },

  // GPS & Navigation  [cat-gps-and-navigation]
  {
    categoryId: "cat-gps-and-navigation",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-gps-and-navigation",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-gps-and-navigation",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-gps-and-navigation",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-gps-and-navigation",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Hair Care Products  [cat-hair-care-products]
  {
    categoryId: "cat-hair-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-hair-care-products",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-hair-care-products",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-hair-care-products",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-hair-care-products",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Hardware  [cat-hardware]
  {
    categoryId: "cat-hardware",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-hardware",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-hardware",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-hardware",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-hardware",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Headphones & Earbuds  [cat-headphones-and-earbuds]
  {
    categoryId: "cat-headphones-and-earbuds",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-headphones-and-earbuds",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-headphones-and-earbuds",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-headphones-and-earbuds",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-headphones-and-earbuds",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Health & Household  [cat-health-and-household]
  {
    categoryId: "cat-health-and-household",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-health-and-household",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-health-and-household",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-health-and-household",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-health-and-household",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Health Care Products  [cat-health-care-products]
  {
    categoryId: "cat-health-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-health-care-products",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-health-care-products",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-health-care-products",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-health-care-products",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Heating, Cooling & Air Quality  [cat-heating-cooling-and-air-quality]
  {
    categoryId: "cat-heating-cooling-and-air-quality",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dyson", "Shark", "Black+Decker", "Honeywell", "Generic Brand"],
  },
  {
    categoryId: "cat-heating-cooling-and-air-quality",
    attributeName: "Power Source",
    isRequired: true,
    pool: ["Corded Electric", "Battery Operated", "Rechargeable"],
  },
  {
    categoryId: "cat-heating-cooling-and-air-quality",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Extra Large"],
  },
  {
    categoryId: "cat-heating-cooling-and-air-quality",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-heating-cooling-and-air-quality",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["1 Year", "2 Years", "3 Years", "5 Years"],
  },

  // Heavy Duty & Commercial Vehicle Equipment  [cat-heavy-duty-and-commercial-vehicle-equipment]
  {
    categoryId: "cat-heavy-duty-and-commercial-vehicle-equipment",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-heavy-duty-and-commercial-vehicle-equipment",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-heavy-duty-and-commercial-vehicle-equipment",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-heavy-duty-and-commercial-vehicle-equipment",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-heavy-duty-and-commercial-vehicle-equipment",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Home Appliances  [cat-home-appliances]
  {
    categoryId: "cat-home-appliances",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dyson", "Shark", "Black+Decker", "Honeywell", "Generic Brand"],
  },
  {
    categoryId: "cat-home-appliances",
    attributeName: "Power Source",
    isRequired: true,
    pool: ["Corded Electric", "Battery Operated", "Rechargeable"],
  },
  {
    categoryId: "cat-home-appliances",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Extra Large"],
  },
  {
    categoryId: "cat-home-appliances",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-home-appliances",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["1 Year", "2 Years", "3 Years", "5 Years"],
  },

  // Home Audio & Theater Products  [cat-home-audio-and-theater-products]
  {
    categoryId: "cat-home-audio-and-theater-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-home-audio-and-theater-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-home-audio-and-theater-products",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-home-audio-and-theater-products",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-home-audio-and-theater-products",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Home Décor Products  [cat-home-d-cor-products]
  {
    categoryId: "cat-home-d-cor-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Threshold", "Better Homes", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-home-d-cor-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Ceramic", "Wood", "Glass", "Metal"],
  },
  {
    categoryId: "cat-home-d-cor-products",
    attributeName: "Color",
    isRequired: true,
    pool: ["White", "Beige", "Grey", "Multicolor", "Black"],
  },
  {
    categoryId: "cat-home-d-cor-products",
    attributeName: "Theme",
    isRequired: false,
    pool: ["Modern", "Rustic", "Seasonal", "Minimalist", "Classic"],
  },
  {
    categoryId: "cat-home-d-cor-products",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },

  // Home Lighting & Ceiling Fans  [cat-home-lighting-and-ceiling-fans]
  {
    categoryId: "cat-home-lighting-and-ceiling-fans",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Rubbermaid", "OXO", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-home-lighting-and-ceiling-fans",
    attributeName: "Material",
    isRequired: true,
    pool: ["Plastic", "Stainless Steel", "Wood", "Glass", "Fabric"],
  },
  {
    categoryId: "cat-home-lighting-and-ceiling-fans",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Clear", "Multicolor"],
  },
  {
    categoryId: "cat-home-lighting-and-ceiling-fans",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },
  {
    categoryId: "cat-home-lighting-and-ceiling-fans",
    attributeName: "Usage Type",
    isRequired: true,
    pool: ["Indoor Use", "Outdoor Use", "Indoor/Outdoor"],
  },

  // Home Storage & Organization  [cat-home-storage-and-organization]
  {
    categoryId: "cat-home-storage-and-organization",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Rubbermaid", "OXO", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-home-storage-and-organization",
    attributeName: "Material",
    isRequired: true,
    pool: ["Plastic", "Stainless Steel", "Wood", "Glass", "Fabric"],
  },
  {
    categoryId: "cat-home-storage-and-organization",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Clear", "Multicolor"],
  },
  {
    categoryId: "cat-home-storage-and-organization",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },
  {
    categoryId: "cat-home-storage-and-organization",
    attributeName: "Usage Type",
    isRequired: true,
    pool: ["Indoor Use", "Outdoor Use", "Indoor/Outdoor"],
  },

  // Home Use Medical Supplies & Equipment  [cat-home-use-medical-supplies-and-equipment]
  {
    categoryId: "cat-home-use-medical-supplies-and-equipment",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-home-use-medical-supplies-and-equipment",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-home-use-medical-supplies-and-equipment",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-home-use-medical-supplies-and-equipment",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-home-use-medical-supplies-and-equipment",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Horse Supplies  [cat-horse-supplies]
  {
    categoryId: "cat-horse-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "cat-horse-supplies",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "cat-horse-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "cat-horse-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "cat-horse-supplies",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // Household Cleaning Supplies  [cat-household-cleaning-supplies]
  {
    categoryId: "cat-household-cleaning-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Rubbermaid", "OXO", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-household-cleaning-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Plastic", "Stainless Steel", "Wood", "Glass", "Fabric"],
  },
  {
    categoryId: "cat-household-cleaning-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Clear", "Multicolor"],
  },
  {
    categoryId: "cat-household-cleaning-supplies",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },
  {
    categoryId: "cat-household-cleaning-supplies",
    attributeName: "Usage Type",
    isRequired: true,
    pool: ["Indoor Use", "Outdoor Use", "Indoor/Outdoor"],
  },

  // Household Supplies  [cat-household-supplies]
  {
    categoryId: "cat-household-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-household-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-household-supplies",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-household-supplies",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-household-supplies",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Hydraulics, Pneumatics & Plumbing  [cat-hydraulics-pneumatics-and-plumbing]
  {
    categoryId: "cat-hydraulics-pneumatics-and-plumbing",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-hydraulics-pneumatics-and-plumbing",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-hydraulics-pneumatics-and-plumbing",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-hydraulics-pneumatics-and-plumbing",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-hydraulics-pneumatics-and-plumbing",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Industrial Adhesives, Sealants & Lubricants  [cat-industrial-adhesives-sealants-and-lubricants]
  {
    categoryId: "cat-industrial-adhesives-sealants-and-lubricants",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-industrial-adhesives-sealants-and-lubricants",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-industrial-adhesives-sealants-and-lubricants",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-industrial-adhesives-sealants-and-lubricants",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-industrial-adhesives-sealants-and-lubricants",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Industrial & Scientific  [cat-industrial-and-scientific]
  {
    categoryId: "cat-industrial-and-scientific",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-industrial-and-scientific",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-industrial-and-scientific",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-industrial-and-scientific",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-industrial-and-scientific",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Industrial Hardware  [cat-industrial-hardware]
  {
    categoryId: "cat-industrial-hardware",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-industrial-hardware",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-industrial-hardware",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-industrial-hardware",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-industrial-hardware",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Industrial Materials  [cat-industrial-materials]
  {
    categoryId: "cat-industrial-materials",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-industrial-materials",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-industrial-materials",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-industrial-materials",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-industrial-materials",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Industrial Power & Hand Tools  [cat-industrial-power-and-hand-tools]
  {
    categoryId: "cat-industrial-power-and-hand-tools",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-industrial-power-and-hand-tools",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-industrial-power-and-hand-tools",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-industrial-power-and-hand-tools",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-industrial-power-and-hand-tools",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Ironing Products  [cat-ironing-products]
  {
    categoryId: "cat-ironing-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dyson", "Shark", "Black+Decker", "Honeywell", "Generic Brand"],
  },
  {
    categoryId: "cat-ironing-products",
    attributeName: "Power Source",
    isRequired: true,
    pool: ["Corded Electric", "Battery Operated", "Rechargeable"],
  },
  {
    categoryId: "cat-ironing-products",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Extra Large"],
  },
  {
    categoryId: "cat-ironing-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-ironing-products",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["1 Year", "2 Years", "3 Years", "5 Years"],
  },

  // Janitorial & Sanitation Supplies  [cat-janitorial-and-sanitation-supplies]
  {
    categoryId: "cat-janitorial-and-sanitation-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-janitorial-and-sanitation-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-janitorial-and-sanitation-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-janitorial-and-sanitation-supplies",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-janitorial-and-sanitation-supplies",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Kids' Dress Up & Pretend Play  [cat-kids-dress-up-and-pretend-play]
  {
    categoryId: "cat-kids-dress-up-and-pretend-play",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-dress-up-and-pretend-play",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-dress-up-and-pretend-play",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-dress-up-and-pretend-play",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-dress-up-and-pretend-play",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Electronics  [cat-kids-electronics]
  {
    categoryId: "cat-kids-electronics",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-electronics",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-electronics",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-electronics",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-electronics",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Furniture  [cat-kids-furniture]
  {
    categoryId: "cat-kids-furniture",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Ashley Furniture", "IKEA", "Wayfair Basics", "Generic Brand"],
  },
  {
    categoryId: "cat-kids-furniture",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Solid Wood",
      "Engineered Wood",
      "Metal",
      "Upholstered Fabric",
      "Plastic",
    ],
  },
  {
    categoryId: "cat-kids-furniture",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Brown", "Grey", "Natural Wood"],
  },
  {
    categoryId: "cat-kids-furniture",
    attributeName: "Dimensions",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "Custom Size"],
  },
  {
    categoryId: "cat-kids-furniture",
    attributeName: "Assembly Required",
    isRequired: false,
    pool: ["Yes", "No", "Partial Assembly"],
  },

  // Kids' Home Store  [cat-kids-home-store]
  {
    categoryId: "cat-kids-home-store",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Rubbermaid", "OXO", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-kids-home-store",
    attributeName: "Material",
    isRequired: true,
    pool: ["Plastic", "Stainless Steel", "Wood", "Glass", "Fabric"],
  },
  {
    categoryId: "cat-kids-home-store",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Clear", "Multicolor"],
  },
  {
    categoryId: "cat-kids-home-store",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },
  {
    categoryId: "cat-kids-home-store",
    attributeName: "Usage Type",
    isRequired: true,
    pool: ["Indoor Use", "Outdoor Use", "Indoor/Outdoor"],
  },

  // Kids' Party Supplies  [cat-kids-party-supplies]
  {
    categoryId: "cat-kids-party-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-party-supplies",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-party-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-party-supplies",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-party-supplies",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Play Boats  [cat-kids-play-boats]
  {
    categoryId: "cat-kids-play-boats",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-play-boats",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-play-boats",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-play-boats",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-play-boats",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Play Buses  [cat-kids-play-buses]
  {
    categoryId: "cat-kids-play-buses",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-play-buses",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-play-buses",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-play-buses",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-play-buses",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Play Cars & Race Cars  [cat-kids-play-cars-and-race-cars]
  {
    categoryId: "cat-kids-play-cars-and-race-cars",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-play-cars-and-race-cars",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-play-cars-and-race-cars",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-play-cars-and-race-cars",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-play-cars-and-race-cars",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Play Tractors  [cat-kids-play-tractors]
  {
    categoryId: "cat-kids-play-tractors",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-play-tractors",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-play-tractors",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-play-tractors",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-play-tractors",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Play Trains & Trams  [cat-kids-play-trains-and-trams]
  {
    categoryId: "cat-kids-play-trains-and-trams",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-play-trains-and-trams",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-play-trains-and-trams",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-play-trains-and-trams",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-play-trains-and-trams",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kids' Play Trucks  [cat-kids-play-trucks]
  {
    categoryId: "cat-kids-play-trucks",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-kids-play-trucks",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-kids-play-trucks",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-kids-play-trucks",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-kids-play-trucks",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Kitchen & Bath Fixtures  [cat-kitchen-and-bath-fixtures]
  {
    categoryId: "cat-kitchen-and-bath-fixtures",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-kitchen-and-bath-fixtures",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-kitchen-and-bath-fixtures",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-kitchen-and-bath-fixtures",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-kitchen-and-bath-fixtures",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Kitchen & Dining  [cat-kitchen-and-dining]
  {
    categoryId: "cat-kitchen-and-dining",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Rubbermaid", "OXO", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-kitchen-and-dining",
    attributeName: "Material",
    isRequired: true,
    pool: ["Plastic", "Stainless Steel", "Wood", "Glass", "Fabric"],
  },
  {
    categoryId: "cat-kitchen-and-dining",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Clear", "Multicolor"],
  },
  {
    categoryId: "cat-kitchen-and-dining",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },
  {
    categoryId: "cat-kitchen-and-dining",
    attributeName: "Usage Type",
    isRequired: true,
    pool: ["Indoor Use", "Outdoor Use", "Indoor/Outdoor"],
  },

  // Knitting & Crochet Supplies  [cat-knitting-and-crochet-supplies]
  {
    categoryId: "cat-knitting-and-crochet-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-knitting-and-crochet-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-knitting-and-crochet-supplies",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-knitting-and-crochet-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-knitting-and-crochet-supplies",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Lab & Scientific Products  [cat-lab-and-scientific-products]
  {
    categoryId: "cat-lab-and-scientific-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-lab-and-scientific-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-lab-and-scientific-products",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-lab-and-scientific-products",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-lab-and-scientific-products",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Laptop Accessories  [cat-laptop-accessories]
  {
    categoryId: "cat-laptop-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Logitech", "Anker", "Belkin", "TP-Link", "Generic Brand"],
  },
  {
    categoryId: "cat-laptop-accessories",
    attributeName: "Compatibility",
    isRequired: true,
    pool: ["Universal", "Windows", "macOS", "iPad", "Android Tablet"],
  },
  {
    categoryId: "cat-laptop-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-laptop-accessories",
    attributeName: "Connectivity Type",
    isRequired: true,
    pool: ["USB-A", "USB-C", "Bluetooth", "Wi-Fi", "HDMI"],
  },
  {
    categoryId: "cat-laptop-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Aluminum", "Silicone"],
  },

  // Laptop Bags  [cat-laptop-bags]
  {
    categoryId: "cat-laptop-bags",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-laptop-bags",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-laptop-bags",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-laptop-bags",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-laptop-bags",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Learning & Education Toys  [cat-learning-and-education-toys]
  {
    categoryId: "cat-learning-and-education-toys",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-learning-and-education-toys",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-learning-and-education-toys",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-learning-and-education-toys",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-learning-and-education-toys",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Legacy Systems  [cat-legacy-systems]
  {
    categoryId: "cat-legacy-systems",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-legacy-systems",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-legacy-systems",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-legacy-systems",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-legacy-systems",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Light Bulbs  [cat-light-bulbs]
  {
    categoryId: "cat-light-bulbs",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-light-bulbs",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-light-bulbs",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-light-bulbs",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-light-bulbs",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Lighting & Ceiling Fans  [cat-lighting-and-ceiling-fans]
  {
    categoryId: "cat-lighting-and-ceiling-fans",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-lighting-and-ceiling-fans",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-lighting-and-ceiling-fans",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-lighting-and-ceiling-fans",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-lighting-and-ceiling-fans",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Lights, Bulbs & Indicators  [cat-lights-bulbs-and-indicators]
  {
    categoryId: "cat-lights-bulbs-and-indicators",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-lights-bulbs-and-indicators",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-lights-bulbs-and-indicators",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-lights-bulbs-and-indicators",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-lights-bulbs-and-indicators",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Luggage  [cat-luggage]
  {
    categoryId: "cat-luggage",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-luggage",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-luggage",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-luggage",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-luggage",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Luggage Sets  [cat-luggage-sets]
  {
    categoryId: "cat-luggage-sets",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-luggage-sets",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-luggage-sets",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-luggage-sets",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-luggage-sets",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Mac Games & Accessories  [cat-mac-games-and-accessories]
  {
    categoryId: "cat-mac-games-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-mac-games-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-mac-games-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-mac-games-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-mac-games-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Makeup  [cat-makeup]
  {
    categoryId: "cat-makeup",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-makeup",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-makeup",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-makeup",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-makeup",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Material Handling Products  [cat-material-handling-products]
  {
    categoryId: "cat-material-handling-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-material-handling-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-material-handling-products",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-material-handling-products",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-material-handling-products",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Measuring & Layout  [cat-measuring-and-layout]
  {
    categoryId: "cat-measuring-and-layout",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-measuring-and-layout",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-measuring-and-layout",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-measuring-and-layout",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-measuring-and-layout",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Men's Accessories  [cat-men-s-accessories]
  {
    categoryId: "cat-men-s-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fossil",
      "Ray-Ban",
      "Coach",
      "Michael Kors",
      "Generic Brand",
      "Levi's",
    ],
  },
  {
    categoryId: "cat-men-s-accessories",
    attributeName: "Material",
    isRequired: true,
    pool: ["Leather", "Metal", "Fabric", "Synthetic Leather", "Canvas"],
  },
  {
    categoryId: "cat-men-s-accessories",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Brown", "Tan", "Navy", "Grey", "Multicolor"],
  },
  {
    categoryId: "cat-men-s-accessories",
    attributeName: "Type",
    isRequired: false,
    pool: ["Belt", "Wallet", "Sunglasses", "Scarf", "Gloves", "Hat"],
  },
  {
    categoryId: "cat-men-s-accessories",
    attributeName: "Style",
    isRequired: false,
    pool: ["Casual", "Formal", "Sporty", "Classic"],
  },

  // Men's Clothing  [cat-men-s-clothing]
  {
    categoryId: "cat-men-s-clothing",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-men-s-clothing",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-men-s-clothing",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-men-s-clothing",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-men-s-clothing",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Men's Shoes  [cat-men-s-shoes]
  {
    categoryId: "cat-men-s-shoes",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Nike",
      "Adidas",
      "Skechers",
      "New Balance",
      "Crocs",
      "Puma",
      "Vans",
    ],
  },
  {
    categoryId: "cat-men-s-shoes",
    attributeName: "Shoe Size",
    isRequired: true,
    pool: ["5", "6", "7", "8", "9", "10", "11", "12", "13"],
  },
  {
    categoryId: "cat-men-s-shoes",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Brown", "Navy", "Grey", "Red", "Pink"],
  },
  {
    categoryId: "cat-men-s-shoes",
    attributeName: "Material",
    isRequired: false,
    pool: ["Leather", "Canvas", "Mesh", "Synthetic", "Suede"],
  },
  {
    categoryId: "cat-men-s-shoes",
    attributeName: "Shoe Type",
    isRequired: true,
    pool: [
      "Sneakers",
      "Sandals",
      "Boots",
      "Slip-On",
      "Athletic",
      "Dress Shoes",
    ],
  },

  // Men's Watches  [cat-men-s-watches]
  {
    categoryId: "cat-men-s-watches",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil", "Casio", "Seiko", "Timex", "Michael Kors", "Citizen"],
  },
  {
    categoryId: "cat-men-s-watches",
    attributeName: "Band Material",
    isRequired: true,
    pool: ["Stainless Steel", "Leather", "Silicone", "Nylon", "Titanium"],
  },
  {
    categoryId: "cat-men-s-watches",
    attributeName: "Display Type",
    isRequired: true,
    pool: ["Analog", "Digital", "Analog-Digital", "Smart Display"],
  },
  {
    categoryId: "cat-men-s-watches",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "Silver", "Gold", "Rose Gold", "Blue"],
  },
  {
    categoryId: "cat-men-s-watches",
    attributeName: "Water Resistance",
    isRequired: false,
    pool: ["30m", "50m", "100m", "200m", "Not Water Resistant"],
  },

  // Messenger Bags  [cat-messenger-bags]
  {
    categoryId: "cat-messenger-bags",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-messenger-bags",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-messenger-bags",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-messenger-bags",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-messenger-bags",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Motorcycle & Powersports  [cat-motorcycle-and-powersports]
  {
    categoryId: "cat-motorcycle-and-powersports",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-motorcycle-and-powersports",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-motorcycle-and-powersports",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-motorcycle-and-powersports",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-motorcycle-and-powersports",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Needlework Supplies  [cat-needlework-supplies]
  {
    categoryId: "cat-needlework-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-needlework-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-needlework-supplies",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-needlework-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-needlework-supplies",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Nintendo 3DS & 2DS Consoles, Games & Accessories  [cat-nintendo-3ds-and-2ds-consoles-games-and-accessories]
  {
    categoryId: "cat-nintendo-3ds-and-2ds-consoles-games-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-nintendo-3ds-and-2ds-consoles-games-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-nintendo-3ds-and-2ds-consoles-games-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-nintendo-3ds-and-2ds-consoles-games-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-nintendo-3ds-and-2ds-consoles-games-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Nintendo DS Games, Consoles & Accessories  [cat-nintendo-ds-games-consoles-and-accessories]
  {
    categoryId: "cat-nintendo-ds-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-nintendo-ds-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-nintendo-ds-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-nintendo-ds-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-nintendo-ds-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Nintendo Switch Consoles, Games & Accessories  [cat-nintendo-switch-consoles-games-and-accessories]
  {
    categoryId: "cat-nintendo-switch-consoles-games-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-nintendo-switch-consoles-games-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-nintendo-switch-consoles-games-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-nintendo-switch-consoles-games-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-nintendo-switch-consoles-games-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Novelty Toys & Amusements  [cat-novelty-toys-and-amusements]
  {
    categoryId: "cat-novelty-toys-and-amusements",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-novelty-toys-and-amusements",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-novelty-toys-and-amusements",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-novelty-toys-and-amusements",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-novelty-toys-and-amusements",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Nursery Furniture, Bedding & Décor  [cat-nursery-furniture-bedding-and-d-cor]
  {
    categoryId: "cat-nursery-furniture-bedding-and-d-cor",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-nursery-furniture-bedding-and-d-cor",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-nursery-furniture-bedding-and-d-cor",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-nursery-furniture-bedding-and-d-cor",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-nursery-furniture-bedding-and-d-cor",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Occupational Health & Safety Products  [cat-occupational-health-and-safety-products]
  {
    categoryId: "cat-occupational-health-and-safety-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-occupational-health-and-safety-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-occupational-health-and-safety-products",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-occupational-health-and-safety-products",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-occupational-health-and-safety-products",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Office Electronics  [cat-office-electronics]
  {
    categoryId: "cat-office-electronics",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-office-electronics",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-office-electronics",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-office-electronics",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-office-electronics",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Oils & Fluids  [cat-oils-and-fluids]
  {
    categoryId: "cat-oils-and-fluids",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-oils-and-fluids",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-oils-and-fluids",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-oils-and-fluids",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-oils-and-fluids",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Online Video Game Services  [cat-online-video-game-services]
  {
    categoryId: "cat-online-video-game-services",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-online-video-game-services",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-online-video-game-services",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-online-video-game-services",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-online-video-game-services",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Oral Care Products  [cat-oral-care-products]
  {
    categoryId: "cat-oral-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-oral-care-products",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-oral-care-products",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-oral-care-products",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-oral-care-products",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Outdoor Recreation  [cat-outdoor-recreation]
  {
    categoryId: "cat-outdoor-recreation",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Adidas", "Wilson", "Coleman", "Generic Brand"],
  },
  {
    categoryId: "cat-outdoor-recreation",
    attributeName: "Activity Type",
    isRequired: true,
    pool: ["Running", "Camping", "Cycling", "Team Sports", "Fitness", "Hiking"],
  },
  {
    categoryId: "cat-outdoor-recreation",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "One Size", "Adjustable"],
  },
  {
    categoryId: "cat-outdoor-recreation",
    attributeName: "Material",
    isRequired: false,
    pool: ["Polyester", "Nylon", "Rubber", "Aluminum", "Foam"],
  },
  {
    categoryId: "cat-outdoor-recreation",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Blue", "Red", "Green", "Multicolor"],
  },

  // Packaging & Shipping Supplies  [cat-packaging-and-shipping-supplies]
  {
    categoryId: "cat-packaging-and-shipping-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-packaging-and-shipping-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-packaging-and-shipping-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-packaging-and-shipping-supplies",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-packaging-and-shipping-supplies",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Paint, Wall Treatments & Supplies  [cat-paint-wall-treatments-and-supplies]
  {
    categoryId: "cat-paint-wall-treatments-and-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-paint-wall-treatments-and-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-paint-wall-treatments-and-supplies",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-paint-wall-treatments-and-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-paint-wall-treatments-and-supplies",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Painting, Drawing & Art Supplies  [cat-painting-drawing-and-art-supplies]
  {
    categoryId: "cat-painting-drawing-and-art-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-painting-drawing-and-art-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-painting-drawing-and-art-supplies",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-painting-drawing-and-art-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-painting-drawing-and-art-supplies",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Party Decorations  [cat-party-decorations]
  {
    categoryId: "cat-party-decorations",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-party-decorations",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-party-decorations",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-party-decorations",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-party-decorations",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Party Supplies  [cat-party-supplies]
  {
    categoryId: "cat-party-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Threshold", "Better Homes", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-party-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Ceramic", "Wood", "Glass", "Metal"],
  },
  {
    categoryId: "cat-party-supplies",
    attributeName: "Color",
    isRequired: true,
    pool: ["White", "Beige", "Grey", "Multicolor", "Black"],
  },
  {
    categoryId: "cat-party-supplies",
    attributeName: "Theme",
    isRequired: false,
    pool: ["Modern", "Rustic", "Seasonal", "Minimalist", "Classic"],
  },
  {
    categoryId: "cat-party-supplies",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },

  // PC Games & Accessories  [cat-pc-games-and-accessories]
  {
    categoryId: "cat-pc-games-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-pc-games-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-pc-games-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-pc-games-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-pc-games-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Perfumes & Fragrances  [cat-perfumes-and-fragrances]
  {
    categoryId: "cat-perfumes-and-fragrances",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-perfumes-and-fragrances",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-perfumes-and-fragrances",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-perfumes-and-fragrances",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-perfumes-and-fragrances",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Personal Care Products  [cat-personal-care-products]
  {
    categoryId: "cat-personal-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-personal-care-products",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-personal-care-products",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-personal-care-products",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-personal-care-products",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Pet Bird Supplies  [cat-pet-bird-supplies]
  {
    categoryId: "cat-pet-bird-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "cat-pet-bird-supplies",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "cat-pet-bird-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "cat-pet-bird-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "cat-pet-bird-supplies",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // PlayStation 3 Games, Consoles & Accessories  [cat-playstation-3-games-consoles-and-accessories]
  {
    categoryId: "cat-playstation-3-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-playstation-3-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-playstation-3-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-playstation-3-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-playstation-3-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // PlayStation 4 Games, Consoles & Accessories  [cat-playstation-4-games-consoles-and-accessories]
  {
    categoryId: "cat-playstation-4-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-playstation-4-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-playstation-4-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-playstation-4-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-playstation-4-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // PlayStation 5 Consoles, Games & Accessories  [cat-playstation-5-consoles-games-and-accessories]
  {
    categoryId: "cat-playstation-5-consoles-games-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-playstation-5-consoles-games-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-playstation-5-consoles-games-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-playstation-5-consoles-games-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-playstation-5-consoles-games-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // PlayStation Vita Games, Consoles & Accessories  [cat-playstation-vita-games-consoles-and-accessories]
  {
    categoryId: "cat-playstation-vita-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-playstation-vita-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-playstation-vita-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-playstation-vita-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-playstation-vita-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Portable Audio & Video  [cat-portable-audio-and-video]
  {
    categoryId: "cat-portable-audio-and-video",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-portable-audio-and-video",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-portable-audio-and-video",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-portable-audio-and-video",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-portable-audio-and-video",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Power Tools & Hand Tools  [cat-power-tools-and-hand-tools]
  {
    categoryId: "cat-power-tools-and-hand-tools",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-power-tools-and-hand-tools",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-power-tools-and-hand-tools",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-power-tools-and-hand-tools",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-power-tools-and-hand-tools",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Power Transmission Products  [cat-power-transmission-products]
  {
    categoryId: "cat-power-transmission-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-power-transmission-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-power-transmission-products",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-power-transmission-products",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-power-transmission-products",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Pregnancy & Maternity Products  [cat-pregnancy-and-maternity-products]
  {
    categoryId: "cat-pregnancy-and-maternity-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-pregnancy-and-maternity-products",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-pregnancy-and-maternity-products",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-pregnancy-and-maternity-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-pregnancy-and-maternity-products",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Printmaking Supplies  [cat-printmaking-supplies]
  {
    categoryId: "cat-printmaking-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-printmaking-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-printmaking-supplies",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-printmaking-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-printmaking-supplies",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Professional Dental Supplies  [cat-professional-dental-supplies]
  {
    categoryId: "cat-professional-dental-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-professional-dental-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-professional-dental-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-professional-dental-supplies",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-professional-dental-supplies",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Professional Medical Supplies  [cat-professional-medical-supplies]
  {
    categoryId: "cat-professional-medical-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-professional-medical-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-professional-medical-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-professional-medical-supplies",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-professional-medical-supplies",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Pumps & Plumbing Equipment  [cat-pumps-and-plumbing-equipment]
  {
    categoryId: "cat-pumps-and-plumbing-equipment",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-pumps-and-plumbing-equipment",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-pumps-and-plumbing-equipment",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-pumps-and-plumbing-equipment",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-pumps-and-plumbing-equipment",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Puppets & Puppet Theaters  [cat-puppets-and-puppet-theaters]
  {
    categoryId: "cat-puppets-and-puppet-theaters",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-puppets-and-puppet-theaters",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-puppets-and-puppet-theaters",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-puppets-and-puppet-theaters",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-puppets-and-puppet-theaters",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Puzzles  [cat-puzzles]
  {
    categoryId: "cat-puzzles",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-puzzles",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-puzzles",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-puzzles",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-puzzles",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Rain Umbrellas  [cat-rain-umbrellas]
  {
    categoryId: "cat-rain-umbrellas",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-rain-umbrellas",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-rain-umbrellas",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-rain-umbrellas",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-rain-umbrellas",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Reptiles & Amphibian Supplies  [cat-reptiles-and-amphibian-supplies]
  {
    categoryId: "cat-reptiles-and-amphibian-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "cat-reptiles-and-amphibian-supplies",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "cat-reptiles-and-amphibian-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "cat-reptiles-and-amphibian-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "cat-reptiles-and-amphibian-supplies",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // Retail Store Fixtures & Equipment  [cat-retail-store-fixtures-and-equipment]
  {
    categoryId: "cat-retail-store-fixtures-and-equipment",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-retail-store-fixtures-and-equipment",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-retail-store-fixtures-and-equipment",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-retail-store-fixtures-and-equipment",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-retail-store-fixtures-and-equipment",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // RV Parts & Accessories  [cat-rv-parts-and-accessories]
  {
    categoryId: "cat-rv-parts-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "cat-rv-parts-and-accessories",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "cat-rv-parts-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "cat-rv-parts-and-accessories",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "cat-rv-parts-and-accessories",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Safety & Security  [cat-safety-and-security]
  {
    categoryId: "cat-safety-and-security",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-safety-and-security",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-safety-and-security",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-safety-and-security",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-safety-and-security",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Science Education Supplies  [cat-science-education-supplies]
  {
    categoryId: "cat-science-education-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-science-education-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-science-education-supplies",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-science-education-supplies",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-science-education-supplies",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Scrapbooking & Stamping Supplies  [cat-scrapbooking-and-stamping-supplies]
  {
    categoryId: "cat-scrapbooking-and-stamping-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-scrapbooking-and-stamping-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-scrapbooking-and-stamping-supplies",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-scrapbooking-and-stamping-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-scrapbooking-and-stamping-supplies",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Seasonal Décor  [cat-seasonal-d-cor]
  {
    categoryId: "cat-seasonal-d-cor",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Threshold", "Better Homes", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-seasonal-d-cor",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Ceramic", "Wood", "Glass", "Metal"],
  },
  {
    categoryId: "cat-seasonal-d-cor",
    attributeName: "Color",
    isRequired: true,
    pool: ["White", "Beige", "Grey", "Multicolor", "Black"],
  },
  {
    categoryId: "cat-seasonal-d-cor",
    attributeName: "Theme",
    isRequired: false,
    pool: ["Modern", "Rustic", "Seasonal", "Minimalist", "Classic"],
  },
  {
    categoryId: "cat-seasonal-d-cor",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },

  // Security & Surveillance Equipment  [cat-security-and-surveillance-equipment]
  {
    categoryId: "cat-security-and-surveillance-equipment",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-security-and-surveillance-equipment",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-security-and-surveillance-equipment",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-security-and-surveillance-equipment",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-security-and-surveillance-equipment",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Sewing Products  [cat-sewing-products]
  {
    categoryId: "cat-sewing-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-sewing-products",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-sewing-products",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-sewing-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-sewing-products",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Sexual Wellness Products  [cat-sexual-wellness-products]
  {
    categoryId: "cat-sexual-wellness-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-sexual-wellness-products",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-sexual-wellness-products",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-sexual-wellness-products",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-sexual-wellness-products",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Shaving & Hair Removal Products  [cat-shaving-and-hair-removal-products]
  {
    categoryId: "cat-shaving-and-hair-removal-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-shaving-and-hair-removal-products",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-shaving-and-hair-removal-products",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-shaving-and-hair-removal-products",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-shaving-and-hair-removal-products",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Skin Care Products  [cat-skin-care-products]
  {
    categoryId: "cat-skin-care-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "L'Oreal",
      "Neutrogena",
      "Maybelline",
      "Nivea",
      "CeraVe",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-skin-care-products",
    attributeName: "Skin/Hair Type",
    isRequired: true,
    pool: ["All Types", "Oily", "Dry", "Combination", "Sensitive", "Curly"],
  },
  {
    categoryId: "cat-skin-care-products",
    attributeName: "Scent",
    isRequired: false,
    pool: ["Unscented", "Floral", "Fresh", "Citrus", "Vanilla"],
  },
  {
    categoryId: "cat-skin-care-products",
    attributeName: "Volume",
    isRequired: false,
    pool: ["30ml", "50ml", "100ml", "200ml", "500ml"],
  },
  {
    categoryId: "cat-skin-care-products",
    attributeName: "Ingredient Type",
    isRequired: true,
    pool: [
      "Natural",
      "Organic",
      "Dermatologist Tested",
      "Fragrance-Free",
      "Standard",
    ],
  },

  // Slot Cars, Race Tracks & Accessories  [cat-slot-cars-race-tracks-and-accessories]
  {
    categoryId: "cat-slot-cars-race-tracks-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-slot-cars-race-tracks-and-accessories",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-slot-cars-race-tracks-and-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-slot-cars-race-tracks-and-accessories",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-slot-cars-race-tracks-and-accessories",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Small Animal Supplies  [cat-small-animal-supplies]
  {
    categoryId: "cat-small-animal-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "cat-small-animal-supplies",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "cat-small-animal-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "cat-small-animal-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "cat-small-animal-supplies",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // Smart Home - Heating & Cooling  [cat-smart-home-heating-and-cooling]
  {
    categoryId: "cat-smart-home-heating-and-cooling",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-heating-and-cooling",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-heating-and-cooling",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-heating-and-cooling",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-heating-and-cooling",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Home Entertainment  [cat-smart-home-home-entertainment]
  {
    categoryId: "cat-smart-home-home-entertainment",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-home-entertainment",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-home-entertainment",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-home-entertainment",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-home-entertainment",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Lawn and Garden  [cat-smart-home-lawn-and-garden]
  {
    categoryId: "cat-smart-home-lawn-and-garden",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-lawn-and-garden",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-lawn-and-garden",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-lawn-and-garden",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-lawn-and-garden",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Lighting  [cat-smart-home-lighting]
  {
    categoryId: "cat-smart-home-lighting",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-lighting",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-lighting",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-lighting",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-lighting",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: New Smart Devices  [cat-smart-home-new-smart-devices]
  {
    categoryId: "cat-smart-home-new-smart-devices",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-new-smart-devices",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-new-smart-devices",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-new-smart-devices",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-new-smart-devices",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Other Solutions  [cat-smart-home-other-solutions]
  {
    categoryId: "cat-smart-home-other-solutions",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-other-solutions",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-other-solutions",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-other-solutions",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-other-solutions",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Plugs and Outlets  [cat-smart-home-plugs-and-outlets]
  {
    categoryId: "cat-smart-home-plugs-and-outlets",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-plugs-and-outlets",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-plugs-and-outlets",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-plugs-and-outlets",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-plugs-and-outlets",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Security Cameras and Systems  [cat-smart-home-security-cameras-and-systems]
  {
    categoryId: "cat-smart-home-security-cameras-and-systems",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-security-cameras-and-systems",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-security-cameras-and-systems",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-security-cameras-and-systems",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-security-cameras-and-systems",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Smart Locks and Entry  [cat-smart-home-smart-locks-and-entry]
  {
    categoryId: "cat-smart-home-smart-locks-and-entry",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-smart-locks-and-entry",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-smart-locks-and-entry",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-smart-locks-and-entry",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-smart-locks-and-entry",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home Thermostats - Compatibility Checker  [cat-smart-home-thermostats-compatibility-checker]
  {
    categoryId: "cat-smart-home-thermostats-compatibility-checker",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-thermostats-compatibility-checker",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-thermostats-compatibility-checker",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-thermostats-compatibility-checker",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-thermostats-compatibility-checker",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Vacuums and Mops  [cat-smart-home-vacuums-and-mops]
  {
    categoryId: "cat-smart-home-vacuums-and-mops",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-vacuums-and-mops",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-vacuums-and-mops",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-vacuums-and-mops",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-vacuums-and-mops",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: Voice Assistants and Hubs  [cat-smart-home-voice-assistants-and-hubs]
  {
    categoryId: "cat-smart-home-voice-assistants-and-hubs",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-voice-assistants-and-hubs",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-voice-assistants-and-hubs",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-voice-assistants-and-hubs",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-voice-assistants-and-hubs",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Smart Home: WiFi and Networking  [cat-smart-home-wifi-and-networking]
  {
    categoryId: "cat-smart-home-wifi-and-networking",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-smart-home-wifi-and-networking",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "cat-smart-home-wifi-and-networking",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "cat-smart-home-wifi-and-networking",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "cat-smart-home-wifi-and-networking",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Sony PSP Games, Consoles & Accessories  [cat-sony-psp-games-consoles-and-accessories]
  {
    categoryId: "cat-sony-psp-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-sony-psp-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-sony-psp-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-sony-psp-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-sony-psp-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Sports & Fitness  [cat-sports-and-fitness]
  {
    categoryId: "cat-sports-and-fitness",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Adidas", "Wilson", "Coleman", "Generic Brand"],
  },
  {
    categoryId: "cat-sports-and-fitness",
    attributeName: "Activity Type",
    isRequired: true,
    pool: ["Running", "Camping", "Cycling", "Team Sports", "Fitness", "Hiking"],
  },
  {
    categoryId: "cat-sports-and-fitness",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "One Size", "Adjustable"],
  },
  {
    categoryId: "cat-sports-and-fitness",
    attributeName: "Material",
    isRequired: false,
    pool: ["Polyester", "Nylon", "Rubber", "Aluminum", "Foam"],
  },
  {
    categoryId: "cat-sports-and-fitness",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Blue", "Red", "Green", "Multicolor"],
  },

  // Sports & Outdoor Play Toys  [cat-sports-and-outdoor-play-toys]
  {
    categoryId: "cat-sports-and-outdoor-play-toys",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-sports-and-outdoor-play-toys",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-sports-and-outdoor-play-toys",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-sports-and-outdoor-play-toys",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-sports-and-outdoor-play-toys",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Sports & Outdoors  [cat-sports-and-outdoors]
  {
    categoryId: "cat-sports-and-outdoors",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Adidas", "Wilson", "Coleman", "Generic Brand"],
  },
  {
    categoryId: "cat-sports-and-outdoors",
    attributeName: "Activity Type",
    isRequired: true,
    pool: ["Running", "Camping", "Cycling", "Team Sports", "Fitness", "Hiking"],
  },
  {
    categoryId: "cat-sports-and-outdoors",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "One Size", "Adjustable"],
  },
  {
    categoryId: "cat-sports-and-outdoors",
    attributeName: "Material",
    isRequired: false,
    pool: ["Polyester", "Nylon", "Rubber", "Aluminum", "Foam"],
  },
  {
    categoryId: "cat-sports-and-outdoors",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Blue", "Red", "Green", "Multicolor"],
  },

  // Sports Nutrition Products  [cat-sports-nutrition-products]
  {
    categoryId: "cat-sports-nutrition-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-sports-nutrition-products",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-sports-nutrition-products",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-sports-nutrition-products",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-sports-nutrition-products",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Stationery & Gift Wrapping Supplies  [cat-stationery-and-gift-wrapping-supplies]
  {
    categoryId: "cat-stationery-and-gift-wrapping-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "cat-stationery-and-gift-wrapping-supplies",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "cat-stationery-and-gift-wrapping-supplies",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "cat-stationery-and-gift-wrapping-supplies",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "cat-stationery-and-gift-wrapping-supplies",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Stuffed Animals & Plush Toys  [cat-stuffed-animals-and-plush-toys]
  {
    categoryId: "cat-stuffed-animals-and-plush-toys",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-stuffed-animals-and-plush-toys",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-stuffed-animals-and-plush-toys",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-stuffed-animals-and-plush-toys",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-stuffed-animals-and-plush-toys",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Suitcases  [cat-suitcases]
  {
    categoryId: "cat-suitcases",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-suitcases",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-suitcases",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-suitcases",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-suitcases",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Tablet Accessories  [cat-tablet-accessories]
  {
    categoryId: "cat-tablet-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Logitech", "Anker", "Belkin", "TP-Link", "Generic Brand"],
  },
  {
    categoryId: "cat-tablet-accessories",
    attributeName: "Compatibility",
    isRequired: true,
    pool: ["Universal", "Windows", "macOS", "iPad", "Android Tablet"],
  },
  {
    categoryId: "cat-tablet-accessories",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-tablet-accessories",
    attributeName: "Connectivity Type",
    isRequired: true,
    pool: ["USB-A", "USB-C", "Bluetooth", "Wi-Fi", "HDMI"],
  },
  {
    categoryId: "cat-tablet-accessories",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Aluminum", "Silicone"],
  },

  // Tablet Replacement Parts  [cat-tablet-replacement-parts]
  {
    categoryId: "cat-tablet-replacement-parts",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Logitech", "Anker", "Belkin", "TP-Link", "Generic Brand"],
  },
  {
    categoryId: "cat-tablet-replacement-parts",
    attributeName: "Compatibility",
    isRequired: true,
    pool: ["Universal", "Windows", "macOS", "iPad", "Android Tablet"],
  },
  {
    categoryId: "cat-tablet-replacement-parts",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-tablet-replacement-parts",
    attributeName: "Connectivity Type",
    isRequired: true,
    pool: ["USB-A", "USB-C", "Bluetooth", "Wi-Fi", "HDMI"],
  },
  {
    categoryId: "cat-tablet-replacement-parts",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Aluminum", "Silicone"],
  },

  // Televisions & Video Products  [cat-televisions-and-video-products]
  {
    categoryId: "cat-televisions-and-video-products",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-televisions-and-video-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-televisions-and-video-products",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-televisions-and-video-products",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-televisions-and-video-products",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Test, Measure & Inspect  [cat-test-measure-and-inspect]
  {
    categoryId: "cat-test-measure-and-inspect",
    attributeName: "Brand",
    isRequired: true,
    pool: ["3M", "DeWalt", "Grainger", "Generic Brand", "Bosch Professional"],
  },
  {
    categoryId: "cat-test-measure-and-inspect",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Stainless Steel", "Plastic", "Composite"],
  },
  {
    categoryId: "cat-test-measure-and-inspect",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Custom"],
  },
  {
    categoryId: "cat-test-measure-and-inspect",
    attributeName: "Industry Use",
    isRequired: true,
    pool: [
      "Manufacturing",
      "Construction",
      "Automotive",
      "Laboratory",
      "General Industrial",
    ],
  },
  {
    categoryId: "cat-test-measure-and-inspect",
    attributeName: "Certification",
    isRequired: false,
    pool: ["ISO Certified", "OSHA Compliant", "CE Marked", "Not Certified"],
  },

  // Toilet Training Products  [cat-toilet-training-products]
  {
    categoryId: "cat-toilet-training-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fisher-Price",
      "Graco",
      "Chicco",
      "Huggies",
      "Pampers",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-toilet-training-products",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-3 Months", "3-6 Months", "6-12 Months", "1-2 Years", "2-4 Years"],
  },
  {
    categoryId: "cat-toilet-training-products",
    attributeName: "Material",
    isRequired: false,
    pool: ["BPA-Free Plastic", "Cotton", "Silicone", "Wood"],
  },
  {
    categoryId: "cat-toilet-training-products",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Pink", "Blue", "Yellow", "Multicolor", "Neutral"],
  },
  {
    categoryId: "cat-toilet-training-products",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "JPMA Certified",
      "ASTM Certified",
      "CPSC Compliant",
      "Not Certified",
    ],
  },

  // Tools & Home Improvement  [cat-tools-and-home-improvement]
  {
    categoryId: "cat-tools-and-home-improvement",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-tools-and-home-improvement",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-tools-and-home-improvement",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-tools-and-home-improvement",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-tools-and-home-improvement",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Toy Figures & Playsets  [cat-toy-figures-and-playsets]
  {
    categoryId: "cat-toy-figures-and-playsets",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-toy-figures-and-playsets",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-toy-figures-and-playsets",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-toy-figures-and-playsets",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-toy-figures-and-playsets",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Toy Vehicle Playsets  [cat-toy-vehicle-playsets]
  {
    categoryId: "cat-toy-vehicle-playsets",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-toy-vehicle-playsets",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-toy-vehicle-playsets",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-toy-vehicle-playsets",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-toy-vehicle-playsets",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Toys & Games  [cat-toys-and-games]
  {
    categoryId: "cat-toys-and-games",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-toys-and-games",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-toys-and-games",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-toys-and-games",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-toys-and-games",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Travel Accessories  [cat-travel-accessories]
  {
    categoryId: "cat-travel-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-travel-accessories",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-travel-accessories",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-travel-accessories",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-travel-accessories",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Travel Duffel Bags  [cat-travel-duffel-bags]
  {
    categoryId: "cat-travel-duffel-bags",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-travel-duffel-bags",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-travel-duffel-bags",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-travel-duffel-bags",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-travel-duffel-bags",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Travel Tote Bags  [cat-travel-tote-bags]
  {
    categoryId: "cat-travel-tote-bags",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-travel-tote-bags",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "cat-travel-tote-bags",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "cat-travel-tote-bags",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "cat-travel-tote-bags",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Tricycles, Scooters & Wagons  [cat-tricycles-scooters-and-wagons]
  {
    categoryId: "cat-tricycles-scooters-and-wagons",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Hasbro",
      "Mattel",
      "LEGO",
      "Fisher-Price",
      "Melissa & Doug",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-tricycles-scooters-and-wagons",
    attributeName: "Age Range",
    isRequired: true,
    pool: ["0-2 Years", "3-5 Years", "6-8 Years", "9-12 Years", "13+ Years"],
  },
  {
    categoryId: "cat-tricycles-scooters-and-wagons",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Wood", "Plush Fabric", "Die-Cast Metal"],
  },
  {
    categoryId: "cat-tricycles-scooters-and-wagons",
    attributeName: "Theme",
    isRequired: false,
    pool: [
      "Adventure",
      "Educational",
      "Fantasy",
      "Vehicles",
      "Animals",
      "Superheroes",
    ],
  },
  {
    categoryId: "cat-tricycles-scooters-and-wagons",
    attributeName: "Safety Certification",
    isRequired: true,
    pool: [
      "ASTM F963 Certified",
      "CPSIA Compliant",
      "CE Marked",
      "Not Certified",
    ],
  },

  // Vacuum Cleaners & Floor Care  [cat-vacuum-cleaners-and-floor-care]
  {
    categoryId: "cat-vacuum-cleaners-and-floor-care",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Dyson", "Shark", "Black+Decker", "Honeywell", "Generic Brand"],
  },
  {
    categoryId: "cat-vacuum-cleaners-and-floor-care",
    attributeName: "Power Source",
    isRequired: true,
    pool: ["Corded Electric", "Battery Operated", "Rechargeable"],
  },
  {
    categoryId: "cat-vacuum-cleaners-and-floor-care",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Extra Large"],
  },
  {
    categoryId: "cat-vacuum-cleaners-and-floor-care",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Grey"],
  },
  {
    categoryId: "cat-vacuum-cleaners-and-floor-care",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["1 Year", "2 Years", "3 Years", "5 Years"],
  },

  // Vehicle Electronics  [cat-vehicle-electronics]
  {
    categoryId: "cat-vehicle-electronics",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-vehicle-electronics",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-vehicle-electronics",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-vehicle-electronics",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-vehicle-electronics",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Video Game Consoles & Accessories  [cat-video-game-consoles-and-accessories]
  {
    categoryId: "cat-video-game-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-video-game-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-video-game-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-video-game-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-video-game-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Video Games  [cat-video-games]
  {
    categoryId: "cat-video-games",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-video-games",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-video-games",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-video-games",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-video-games",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Video Projectors  [cat-video-projectors]
  {
    categoryId: "cat-video-projectors",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-video-projectors",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-video-projectors",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-video-projectors",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-video-projectors",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Virtual Reality Hardware & Accessories  [cat-virtual-reality-hardware-and-accessories]
  {
    categoryId: "cat-virtual-reality-hardware-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-virtual-reality-hardware-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-virtual-reality-hardware-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-virtual-reality-hardware-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-virtual-reality-hardware-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Vision Products  [cat-vision-products]
  {
    categoryId: "cat-vision-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-vision-products",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-vision-products",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-vision-products",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-vision-products",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Wall Art  [cat-wall-art]
  {
    categoryId: "cat-wall-art",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Threshold", "Better Homes", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "cat-wall-art",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Ceramic", "Wood", "Glass", "Metal"],
  },
  {
    categoryId: "cat-wall-art",
    attributeName: "Color",
    isRequired: true,
    pool: ["White", "Beige", "Grey", "Multicolor", "Black"],
  },
  {
    categoryId: "cat-wall-art",
    attributeName: "Theme",
    isRequired: false,
    pool: ["Modern", "Rustic", "Seasonal", "Minimalist", "Classic"],
  },
  {
    categoryId: "cat-wall-art",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },

  // Wearable Technology  [cat-wearable-technology]
  {
    categoryId: "cat-wearable-technology",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "cat-wearable-technology",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "cat-wearable-technology",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "cat-wearable-technology",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "cat-wearable-technology",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Welding & Soldering  [cat-welding-and-soldering]
  {
    categoryId: "cat-welding-and-soldering",
    attributeName: "Brand",
    isRequired: true,
    pool: ["DeWalt", "Black+Decker", "Makita", "Stanley", "Generic Brand"],
  },
  {
    categoryId: "cat-welding-and-soldering",
    attributeName: "Material",
    isRequired: true,
    pool: ["Steel", "Aluminum", "Plastic", "Brass", "Composite"],
  },
  {
    categoryId: "cat-welding-and-soldering",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Corded Electric", "Battery Operated", "Manual", "Pneumatic"],
  },
  {
    categoryId: "cat-welding-and-soldering",
    attributeName: "Size/Dimension",
    isRequired: false,
    pool: ["Small", "Medium", "Large", "Standard"],
  },
  {
    categoryId: "cat-welding-and-soldering",
    attributeName: "Certification",
    isRequired: true,
    pool: ["UL Listed", "CE Marked", "ETL Certified", "Not Certified"],
  },

  // Wellness & Relaxation Products  [cat-wellness-and-relaxation-products]
  {
    categoryId: "cat-wellness-and-relaxation-products",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Johnson & Johnson",
      "Nature Made",
      "Centrum",
      "Generic Brand",
      "Kirkland",
    ],
  },
  {
    categoryId: "cat-wellness-and-relaxation-products",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Tablet", "Capsule", "Liquid", "Powder", "Device", "Topical"],
  },
  {
    categoryId: "cat-wellness-and-relaxation-products",
    attributeName: "Size/Volume",
    isRequired: false,
    pool: ["30 Count", "60 Count", "100 Count", "250ml", "500ml"],
  },
  {
    categoryId: "cat-wellness-and-relaxation-products",
    attributeName: "Usage Type",
    isRequired: false,
    pool: ["Daily Use", "As Needed", "Occasional Use"],
  },
  {
    categoryId: "cat-wellness-and-relaxation-products",
    attributeName: "Certification",
    isRequired: true,
    pool: [
      "FDA Registered",
      "GMP Certified",
      "Not Certified",
      "Third-Party Tested",
    ],
  },

  // Wii Games, Consoles & Accessories  [cat-wii-games-consoles-and-accessories]
  {
    categoryId: "cat-wii-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-wii-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-wii-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-wii-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-wii-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Wii U Games, Consoles & Accessories  [cat-wii-u-games-consoles-and-accessories]
  {
    categoryId: "cat-wii-u-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-wii-u-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-wii-u-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-wii-u-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-wii-u-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Women's Accessories  [cat-women-s-accessories]
  {
    categoryId: "cat-women-s-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Fossil",
      "Ray-Ban",
      "Coach",
      "Michael Kors",
      "Generic Brand",
      "Levi's",
    ],
  },
  {
    categoryId: "cat-women-s-accessories",
    attributeName: "Material",
    isRequired: true,
    pool: ["Leather", "Metal", "Fabric", "Synthetic Leather", "Canvas"],
  },
  {
    categoryId: "cat-women-s-accessories",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Brown", "Tan", "Navy", "Grey", "Multicolor"],
  },
  {
    categoryId: "cat-women-s-accessories",
    attributeName: "Type",
    isRequired: false,
    pool: ["Belt", "Wallet", "Sunglasses", "Scarf", "Gloves", "Hat"],
  },
  {
    categoryId: "cat-women-s-accessories",
    attributeName: "Style",
    isRequired: false,
    pool: ["Casual", "Formal", "Sporty", "Classic"],
  },

  // Women's Clothing  [cat-women-s-clothing]
  {
    categoryId: "cat-women-s-clothing",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Carter's",
      "OshKosh",
      "Gap Kids",
      "H&M",
      "Zara",
      "Nike",
      "Adidas",
      "Generic Brand",
    ],
  },
  {
    categoryId: "cat-women-s-clothing",
    attributeName: "Size",
    isRequired: true,
    pool: [
      "2T",
      "3T",
      "4T",
      "5-6",
      "7-8",
      "10-12",
      "14-16",
      "S",
      "M",
      "L",
      "XL",
    ],
  },
  {
    categoryId: "cat-women-s-clothing",
    attributeName: "Color",
    isRequired: true,
    pool: [
      "Black",
      "White",
      "Navy",
      "Red",
      "Pink",
      "Blue",
      "Green",
      "Grey",
      "Multicolor",
    ],
  },
  {
    categoryId: "cat-women-s-clothing",
    attributeName: "Material",
    isRequired: false,
    pool: ["Cotton", "Polyester", "Cotton Blend", "Denim", "Fleece", "Linen"],
  },
  {
    categoryId: "cat-women-s-clothing",
    attributeName: "Fit",
    isRequired: false,
    pool: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Loose Fit"],
  },

  // Women's Handbags  [cat-women-s-handbags]
  {
    categoryId: "cat-women-s-handbags",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Coach", "Michael Kors", "Kate Spade", "Fossil", "Generic Brand"],
  },
  {
    categoryId: "cat-women-s-handbags",
    attributeName: "Material",
    isRequired: true,
    pool: ["Genuine Leather", "Synthetic Leather", "Canvas", "Nylon"],
  },
  {
    categoryId: "cat-women-s-handbags",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Brown", "Tan", "Red", "White", "Multicolor"],
  },
  {
    categoryId: "cat-women-s-handbags",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Magnetic Snap", "Drawstring", "Clasp"],
  },
  {
    categoryId: "cat-women-s-handbags",
    attributeName: "Bag Type",
    isRequired: false,
    pool: ["Tote", "Crossbody", "Shoulder Bag", "Clutch", "Satchel"],
  },

  // Women's Jewelry  [cat-women-s-jewelry]
  {
    categoryId: "cat-women-s-jewelry",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Pandora",
      "Swarovski",
      "Kay Jewelers",
      "Generic Brand",
      "Tiffany-Style",
    ],
  },
  {
    categoryId: "cat-women-s-jewelry",
    attributeName: "Material",
    isRequired: true,
    pool: [
      "Sterling Silver",
      "Gold Plated",
      "Stainless Steel",
      "14K Gold",
      "Rose Gold",
    ],
  },
  {
    categoryId: "cat-women-s-jewelry",
    attributeName: "Type",
    isRequired: true,
    pool: ["Necklace", "Ring", "Earrings", "Bracelet", "Anklet"],
  },
  {
    categoryId: "cat-women-s-jewelry",
    attributeName: "Gemstone",
    isRequired: false,
    pool: ["None", "Cubic Zirconia", "Pearl", "Diamond", "Birthstone"],
  },
  {
    categoryId: "cat-women-s-jewelry",
    attributeName: "Occasion",
    isRequired: false,
    pool: ["Everyday", "Wedding", "Anniversary", "Gift"],
  },

  // Women's Shoes  [cat-women-s-shoes]
  {
    categoryId: "cat-women-s-shoes",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Nike",
      "Adidas",
      "Skechers",
      "New Balance",
      "Crocs",
      "Puma",
      "Vans",
    ],
  },
  {
    categoryId: "cat-women-s-shoes",
    attributeName: "Shoe Size",
    isRequired: true,
    pool: ["5", "6", "7", "8", "9", "10", "11", "12", "13"],
  },
  {
    categoryId: "cat-women-s-shoes",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Brown", "Navy", "Grey", "Red", "Pink"],
  },
  {
    categoryId: "cat-women-s-shoes",
    attributeName: "Material",
    isRequired: false,
    pool: ["Leather", "Canvas", "Mesh", "Synthetic", "Suede"],
  },
  {
    categoryId: "cat-women-s-shoes",
    attributeName: "Shoe Type",
    isRequired: true,
    pool: [
      "Sneakers",
      "Sandals",
      "Boots",
      "Slip-On",
      "Athletic",
      "Dress Shoes",
    ],
  },

  // Women's Watches  [cat-women-s-watches]
  {
    categoryId: "cat-women-s-watches",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Fossil", "Casio", "Seiko", "Timex", "Michael Kors", "Citizen"],
  },
  {
    categoryId: "cat-women-s-watches",
    attributeName: "Band Material",
    isRequired: true,
    pool: ["Stainless Steel", "Leather", "Silicone", "Nylon", "Titanium"],
  },
  {
    categoryId: "cat-women-s-watches",
    attributeName: "Display Type",
    isRequired: true,
    pool: ["Analog", "Digital", "Analog-Digital", "Smart Display"],
  },
  {
    categoryId: "cat-women-s-watches",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "Silver", "Gold", "Rose Gold", "Blue"],
  },
  {
    categoryId: "cat-women-s-watches",
    attributeName: "Water Resistance",
    isRequired: false,
    pool: ["30m", "50m", "100m", "200m", "Not Water Resistant"],
  },

  // Xbox 360 Games, Consoles & Accessories  [cat-xbox-360-games-consoles-and-accessories]
  {
    categoryId: "cat-xbox-360-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-xbox-360-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-xbox-360-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-xbox-360-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-xbox-360-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Xbox One Games, Consoles & Accessories  [cat-xbox-one-games-consoles-and-accessories]
  {
    categoryId: "cat-xbox-one-games-consoles-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-xbox-one-games-consoles-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-xbox-one-games-consoles-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-xbox-one-games-consoles-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-xbox-one-games-consoles-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Xbox Series X & S Consoles, Games & Accessories  [cat-xbox-series-x-and-s-consoles-games-and-accessories]
  {
    categoryId: "cat-xbox-series-x-and-s-consoles-games-and-accessories",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "cat-xbox-series-x-and-s-consoles-games-and-accessories",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "cat-xbox-series-x-and-s-consoles-games-and-accessories",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "cat-xbox-series-x-and-s-consoles-games-and-accessories",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "cat-xbox-series-x-and-s-consoles-games-and-accessories",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Arts, Crafts & Sewing  [virtual-arts-crafts-and-sewing]
  {
    categoryId: "virtual-arts-crafts-and-sewing",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Crayola", "Elmer's", "DMC", "Fiskars", "Generic Brand"],
  },
  {
    categoryId: "virtual-arts-crafts-and-sewing",
    attributeName: "Material",
    isRequired: true,
    pool: ["Paper", "Fabric", "Wood", "Plastic", "Metal", "Mixed Media"],
  },
  {
    categoryId: "virtual-arts-crafts-and-sewing",
    attributeName: "Type",
    isRequired: true,
    pool: ["Kit", "Tool", "Supply Pack", "Single Item", "Refill"],
  },
  {
    categoryId: "virtual-arts-crafts-and-sewing",
    attributeName: "Color",
    isRequired: false,
    pool: ["Assorted", "White", "Multicolor", "Natural"],
  },
  {
    categoryId: "virtual-arts-crafts-and-sewing",
    attributeName: "Skill Level",
    isRequired: false,
    pool: ["Beginner", "Intermediate", "Advanced", "All Levels"],
  },

  // Automotive  [virtual-automotive]
  {
    categoryId: "virtual-automotive",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Bosch", "Michelin", "3M", "ACDelco", "Generic Brand", "Mobil 1"],
  },
  {
    categoryId: "virtual-automotive",
    attributeName: "Vehicle Type",
    isRequired: true,
    pool: ["Sedan", "SUV", "Truck", "Motorcycle", "Universal Fit"],
  },
  {
    categoryId: "virtual-automotive",
    attributeName: "Material",
    isRequired: false,
    pool: ["Rubber", "Metal", "Plastic", "Chrome", "Carbon Fiber"],
  },
  {
    categoryId: "virtual-automotive",
    attributeName: "Fitment Position",
    isRequired: false,
    pool: ["Front", "Rear", "Interior", "Exterior", "Universal"],
  },
  {
    categoryId: "virtual-automotive",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["90 Days", "6 Months", "1 Year", "2 Years", "Lifetime"],
  },

  // Bags & Accessories  [virtual-bags-and-accessories]
  {
    categoryId: "virtual-bags-and-accessories",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Samsonite",
      "American Tourister",
      "JanSport",
      "Herschel",
      "Generic Brand",
    ],
  },
  {
    categoryId: "virtual-bags-and-accessories",
    attributeName: "Material",
    isRequired: true,
    pool: ["Polyester", "Nylon", "ABS Hard Shell", "Polycarbonate", "Canvas"],
  },
  {
    categoryId: "virtual-bags-and-accessories",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "Navy", "Grey", "Red", "Blue", "Multicolor"],
  },
  {
    categoryId: "virtual-bags-and-accessories",
    attributeName: "Capacity",
    isRequired: false,
    pool: ["20L", "30L", "40L", "50L", "60L+"],
  },
  {
    categoryId: "virtual-bags-and-accessories",
    attributeName: "Closure Type",
    isRequired: false,
    pool: ["Zipper", "Buckle", "Combination Lock", "TSA Lock"],
  },

  // Boys' Fashion  [virtual-boys-fashion]
  {
    categoryId: "virtual-boys-fashion",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Zara", "H&M", "Levi's", "Generic Brand", "Adidas"],
  },
  {
    categoryId: "virtual-boys-fashion",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Navy", "Red", "Multicolor"],
  },
  {
    categoryId: "virtual-boys-fashion",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Leather", "Denim", "Blended Fabric"],
  },
  {
    categoryId: "virtual-boys-fashion",
    attributeName: "Size",
    isRequired: false,
    pool: ["XS", "S", "M", "L", "XL", "One Size"],
  },
  {
    categoryId: "virtual-boys-fashion",
    attributeName: "Style",
    isRequired: false,
    pool: ["Casual", "Formal", "Sport", "Trendy"],
  },

  // Electronics  [virtual-electronics]
  {
    categoryId: "virtual-electronics",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Samsung", "Sony", "Anker", "Logitech", "JBL", "Generic Brand"],
  },
  {
    categoryId: "virtual-electronics",
    attributeName: "Color",
    isRequired: false,
    pool: ["Black", "White", "Silver", "Blue", "Grey"],
  },
  {
    categoryId: "virtual-electronics",
    attributeName: "Power Source",
    isRequired: false,
    pool: [
      "Battery Operated",
      "Rechargeable Battery",
      "AC Adapter",
      "USB Powered",
    ],
  },
  {
    categoryId: "virtual-electronics",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Bluetooth", "Wi-Fi", "Wired", "USB-C", "NFC"],
  },
  {
    categoryId: "virtual-electronics",
    attributeName: "Warranty Period",
    isRequired: true,
    pool: ["6 Months", "1 Year", "2 Years", "3 Years"],
  },

  // Fashion  [virtual-fashion]
  {
    categoryId: "virtual-fashion",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Zara", "H&M", "Levi's", "Generic Brand", "Adidas"],
  },
  {
    categoryId: "virtual-fashion",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Navy", "Red", "Multicolor"],
  },
  {
    categoryId: "virtual-fashion",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Leather", "Denim", "Blended Fabric"],
  },
  {
    categoryId: "virtual-fashion",
    attributeName: "Size",
    isRequired: false,
    pool: ["XS", "S", "M", "L", "XL", "One Size"],
  },
  {
    categoryId: "virtual-fashion",
    attributeName: "Style",
    isRequired: false,
    pool: ["Casual", "Formal", "Sport", "Trendy"],
  },

  // Girls' Fashion  [virtual-girls-fashion]
  {
    categoryId: "virtual-girls-fashion",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Zara", "H&M", "Levi's", "Generic Brand", "Adidas"],
  },
  {
    categoryId: "virtual-girls-fashion",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Navy", "Red", "Multicolor"],
  },
  {
    categoryId: "virtual-girls-fashion",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Leather", "Denim", "Blended Fabric"],
  },
  {
    categoryId: "virtual-girls-fashion",
    attributeName: "Size",
    isRequired: false,
    pool: ["XS", "S", "M", "L", "XL", "One Size"],
  },
  {
    categoryId: "virtual-girls-fashion",
    attributeName: "Style",
    isRequired: false,
    pool: ["Casual", "Formal", "Sport", "Trendy"],
  },

  // Home & Kitchen  [virtual-home-and-kitchen]
  {
    categoryId: "virtual-home-and-kitchen",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Rubbermaid", "OXO", "Generic Brand", "IKEA"],
  },
  {
    categoryId: "virtual-home-and-kitchen",
    attributeName: "Material",
    isRequired: true,
    pool: ["Plastic", "Stainless Steel", "Wood", "Glass", "Fabric"],
  },
  {
    categoryId: "virtual-home-and-kitchen",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Clear", "Multicolor"],
  },
  {
    categoryId: "virtual-home-and-kitchen",
    attributeName: "Size",
    isRequired: false,
    pool: ["Small", "Medium", "Large"],
  },
  {
    categoryId: "virtual-home-and-kitchen",
    attributeName: "Usage Type",
    isRequired: true,
    pool: ["Indoor Use", "Outdoor Use", "Indoor/Outdoor"],
  },

  // Men's Fashion  [virtual-men-s-fashion]
  {
    categoryId: "virtual-men-s-fashion",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Zara", "H&M", "Levi's", "Generic Brand", "Adidas"],
  },
  {
    categoryId: "virtual-men-s-fashion",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Navy", "Red", "Multicolor"],
  },
  {
    categoryId: "virtual-men-s-fashion",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Leather", "Denim", "Blended Fabric"],
  },
  {
    categoryId: "virtual-men-s-fashion",
    attributeName: "Size",
    isRequired: false,
    pool: ["XS", "S", "M", "L", "XL", "One Size"],
  },
  {
    categoryId: "virtual-men-s-fashion",
    attributeName: "Style",
    isRequired: false,
    pool: ["Casual", "Formal", "Sport", "Trendy"],
  },

  // Nintendo  [virtual-nintendo]
  {
    categoryId: "virtual-nintendo",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "virtual-nintendo",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "virtual-nintendo",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "virtual-nintendo",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "virtual-nintendo",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // PC & Mac Games  [virtual-pc-and-mac-games]
  {
    categoryId: "virtual-pc-and-mac-games",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "virtual-pc-and-mac-games",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "virtual-pc-and-mac-games",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "virtual-pc-and-mac-games",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "virtual-pc-and-mac-games",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Pet Supplies  [virtual-pet-supplies]
  {
    categoryId: "virtual-pet-supplies",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Purina", "Kong", "Petmate", "Generic Brand", "Zoo Med"],
  },
  {
    categoryId: "virtual-pet-supplies",
    attributeName: "Pet Size",
    isRequired: true,
    pool: ["Small", "Medium", "Large", "All Sizes"],
  },
  {
    categoryId: "virtual-pet-supplies",
    attributeName: "Product Type",
    isRequired: true,
    pool: ["Food", "Toy", "Grooming", "Habitat/Housing", "Accessory"],
  },
  {
    categoryId: "virtual-pet-supplies",
    attributeName: "Material",
    isRequired: false,
    pool: ["Plastic", "Fabric", "Rubber", "Natural Fiber"],
  },
  {
    categoryId: "virtual-pet-supplies",
    attributeName: "Package Weight",
    isRequired: false,
    pool: ["Under 1 lb", "1-5 lbs", "5-15 lbs", "15+ lbs"],
  },

  // PlayStation  [virtual-playstation]
  {
    categoryId: "virtual-playstation",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "virtual-playstation",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "virtual-playstation",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "virtual-playstation",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "virtual-playstation",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },

  // Smart Home  [virtual-smart-home]
  {
    categoryId: "virtual-smart-home",
    attributeName: "Brand",
    isRequired: true,
    pool: [
      "Amazon",
      "Google Nest",
      "Philips Hue",
      "Ring",
      "TP-Link Kasa",
      "Generic Brand",
    ],
  },
  {
    categoryId: "virtual-smart-home",
    attributeName: "Connectivity",
    isRequired: true,
    pool: ["Wi-Fi", "Bluetooth", "Zigbee", "Z-Wave"],
  },
  {
    categoryId: "virtual-smart-home",
    attributeName: "Power Source",
    isRequired: false,
    pool: ["Plug-In", "Battery Operated", "Hardwired"],
  },
  {
    categoryId: "virtual-smart-home",
    attributeName: "Compatibility",
    isRequired: true,
    pool: [
      "Amazon Alexa",
      "Google Assistant",
      "Apple HomeKit",
      "Works with All",
    ],
  },
  {
    categoryId: "virtual-smart-home",
    attributeName: "Color",
    isRequired: false,
    pool: ["White", "Black", "Silver"],
  },

  // Women's Fashion  [virtual-women-s-fashion]
  {
    categoryId: "virtual-women-s-fashion",
    attributeName: "Brand",
    isRequired: true,
    pool: ["Nike", "Zara", "H&M", "Levi's", "Generic Brand", "Adidas"],
  },
  {
    categoryId: "virtual-women-s-fashion",
    attributeName: "Color",
    isRequired: true,
    pool: ["Black", "White", "Navy", "Red", "Multicolor"],
  },
  {
    categoryId: "virtual-women-s-fashion",
    attributeName: "Material",
    isRequired: true,
    pool: ["Cotton", "Polyester", "Leather", "Denim", "Blended Fabric"],
  },
  {
    categoryId: "virtual-women-s-fashion",
    attributeName: "Size",
    isRequired: false,
    pool: ["XS", "S", "M", "L", "XL", "One Size"],
  },
  {
    categoryId: "virtual-women-s-fashion",
    attributeName: "Style",
    isRequired: false,
    pool: ["Casual", "Formal", "Sport", "Trendy"],
  },

  // Xbox  [virtual-xbox]
  {
    categoryId: "virtual-xbox",
    attributeName: "Platform",
    isRequired: true,
    pool: [
      "PlayStation",
      "Xbox",
      "Nintendo Switch",
      "PC",
      "Mac",
      "Multi-Platform",
    ],
  },
  {
    categoryId: "virtual-xbox",
    attributeName: "Genre",
    isRequired: true,
    pool: [
      "Action",
      "Adventure",
      "Sports",
      "Racing",
      "RPG",
      "Strategy",
      "Puzzle",
    ],
  },
  {
    categoryId: "virtual-xbox",
    attributeName: "Edition",
    isRequired: false,
    pool: [
      "Standard Edition",
      "Deluxe Edition",
      "Collector's Edition",
      "Digital Edition",
    ],
  },
  {
    categoryId: "virtual-xbox",
    attributeName: "Region",
    isRequired: true,
    pool: ["NTSC (US)", "PAL (EU)", "Region Free"],
  },
  {
    categoryId: "virtual-xbox",
    attributeName: "Condition",
    isRequired: false,
    pool: ["New", "Used - Like New", "Used - Good", "Refurbished"],
  },
];
