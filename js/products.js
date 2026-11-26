/* ==========================================================================
   GREEVO – Sample Product Dataset (Frontend Demo)
   18 realistic eco-friendly products across Clothing, Bags, and Home & Kitchen.
   Note: Sustainability scores & carbon footprint figures are illustrative demo data.
   ========================================================================== */

const GREEVO_PRODUCTS = [
  // -------------------- CLOTHING (6) --------------------
  {
    id: "cl-01",
    name: "Organic Cotton Minimalist Crew Tee",
    category: "Clothing",
    subCategory: "Tops & Tees",
    price: 899,
    image: "images/prod-cl-01.jpg",
    description: "Breathable everyday crew-neck t-shirt crafted from 100% GOTS-certified organic cotton using low-impact botanical dyes and zero synthetic softeners.",
    material: "100% GOTS-Certified Organic Cotton (180 GSM)",
    sustainabilityScore: 88,
    carbonFootprint: "1.9 kg CO₂e",
    conventionalCarbon: "5.5 kg CO₂e",
    carbonValue: 1.9,
    rating: 4.8,
    reviews: 142,
    ecoTags: ["Organic", "Water-Saving", "Plastic-Free"],
    features: [
      "GOTS-certified organic cotton grown without synthetic pesticides",
      "Dyed using closed-loop water recycling",
      "Plastic-free packaging with recycled kraft tag",
      "Pre-shrunk breathable weave suitable for all-day wear"
    ]
  },
  {
    id: "cl-02",
    name: "Hemp & Linen Relaxed Resort Shirt",
    category: "Clothing",
    subCategory: "Shirts & Jackets",
    price: 1699,
    image: "images/prod-cl-02.jpg",
    description: "Tailored warm-weather button-down blending durable industrial hemp with airy European flax linen, finished with biodegradable coconut shell buttons.",
    material: "55% Hemp, 45% European Flax Linen",
    sustainabilityScore: 92,
    carbonFootprint: "2.1 kg CO₂e",
    conventionalCarbon: "6.4 kg CO₂e",
    carbonValue: 2.1,
    rating: 4.9,
    reviews: 96,
    ecoTags: ["Biodegradable", "Low Water", "Zero Plastic"],
    features: [
      "Hemp requires 50% less water than conventional cotton (illustrative)",
      "Natural coconut-shell buttons instead of plastic",
      "Softens naturally with every wash",
      "Moisture-wicking and UV-protective natural weave"
    ]
  },
  {
    id: "cl-03",
    name: "Recycled Denim Utility Overshirt",
    category: "Clothing",
    subCategory: "Shirts & Jackets",
    price: 2499,
    image: "images/prod-cl-03.jpg",
    description: "Structured layering overshirt woven from post-consumer recycled denim fibers blended with Tencel lyocell for softness and durability.",
    material: "80% Recycled Cotton Denim, 20% Tencel™ Lyocell",
    sustainabilityScore: 84,
    carbonFootprint: "4.2 kg CO₂e",
    conventionalCarbon: "14.0 kg CO₂e",
    carbonValue: 4.2,
    rating: 4.7,
    reviews: 78,
    ecoTags: ["Recycled Fibers", "Circular Fashion", "Low Impact Dye"],
    features: [
      "Made from shredded post-consumer denim waste",
      "Ozone-washed finish instead of harsh chemical bleaching",
      "Reinforced double-stitched utility pockets",
      "Nickel-free antique metal shanks"
    ]
  },
  {
    id: "cl-04",
    name: "Tencel™ Lyocell Wrap Midi Dress",
    category: "Clothing",
    subCategory: "Dresses & Bottoms",
    price: 2299,
    image: "images/prod-cl-04.svg",
    description: "Fluid silhouette wrap dress spun from sustainably harvested eucalyptus wood pulp in a closed-loop process that recovers 99% of solvents.",
    material: "100% Lenzing Tencel™ Lyocell",
    sustainabilityScore: 90,
    carbonFootprint: "2.6 kg CO₂e",
    conventionalCarbon: "8.2 kg CO₂e",
    carbonValue: 2.6,
    rating: 4.8,
    reviews: 114,
    ecoTags: ["Closed-Loop", "Biodegradable", "Botanical Fiber"],
    features: [
      "Silky drape sourced from FSC-certified eucalyptus pulp",
      "Adjustable tie waist for a versatile fit",
      "Gentle on sensitive skin and naturally breathable",
      "Hidden side-seam pockets"
    ]
  },
  {
    id: "cl-05",
    name: "Bamboo Viscose Lounge Joggers",
    category: "Clothing",
    subCategory: "Dresses & Bottoms",
    price: 1499,
    image: "images/prod-cl-05.jpg",
    description: "Ultra-soft tapered joggers crafted from organically grown bamboo fiber and organic cotton with an unbleached cotton drawstring.",
    material: "70% Bamboo Fiber, 30% Organic Cotton",
    sustainabilityScore: 85,
    carbonFootprint: "2.4 kg CO₂e",
    conventionalCarbon: "6.8 kg CO₂e",
    carbonValue: 2.4,
    rating: 4.6,
    reviews: 88,
    ecoTags: ["Bamboo Blend", "Organic Cotton", "Comfort Fit"],
    features: [
      "Thermo-regulating bamboo-cotton French terry knit",
      "Organic cotton drawcord with zero polyester fleece shedding",
      "Deep front pockets and rib-knit ankle cuffs",
      "Ethically stitched in small batches"
    ]
  },
  {
    id: "cl-06",
    name: "Upcycled Cotton Knit Cardigan",
    category: "Clothing",
    subCategory: "Tops & Tees",
    price: 2199,
    image: "images/prod-cl-06.svg",
    description: "Cozy textured button cardigan spun from factory cotton offcuts sorted by color—eliminating the need for fresh dyeing.",
    material: "85% Upcycled Pre-Consumer Cotton, 15% Recycled PET Trim",
    sustainabilityScore: 89,
    carbonFootprint: "2.3 kg CO₂e",
    conventionalCarbon: "7.9 kg CO₂e",
    carbonValue: 2.3,
    rating: 4.7,
    reviews: 64,
    ecoTags: ["Upcycled", "Zero Dye", "Small Batch"],
    features: [
      "Uses pre-sorted garment cutting-floor cotton scraps",
      "Natural corozo nut buttons",
      "Medium-weight fisherman rib stitch for year-round layering",
      "Zero virgin dye wastewater generated"
    ]
  },

  // -------------------- BAGS (6) --------------------
  {
    id: "bg-01",
    name: "Handwoven Golden Jute Market Tote",
    category: "Bags",
    subCategory: "Jute Bags",
    price: 499,
    image: "images/prod-bg-01.jpg",
    description: "Sturdy, plastic-free market carryall handwoven from natural unbleached Bengal jute with cushioned organic cotton webbing handles.",
    material: "100% Natural Bengal Jute & Organic Cotton Handles",
    sustainabilityScore: 94,
    carbonFootprint: "0.6 kg CO₂e",
    conventionalCarbon: "3.1 kg CO₂e",
    carbonValue: 0.6,
    rating: 4.9,
    reviews: 215,
    ecoTags: ["Jute", "Biodegradable", "Plastic-Free"],
    features: [
      "Supports up to 15 kg of groceries or daily essentials",
      "100% compostable natural plant fibers",
      "Wide gusset base stands upright for easy packing",
      "Handcrafted by rural artisan cooperatives"
    ]
  },
  {
    id: "bg-02",
    name: "Foldable rPET Reusable Shopping Bags (Set of 2)",
    category: "Bags",
    subCategory: "Reusable Shopping Bags",
    price: 399,
    image: "images/prod-bg-02.jpg",
    description: "Featherlight pocket-sized shopping totes made from recycled post-consumer PET bottles—each set diverts roughly 12 plastic bottles from landfills (illustrative).",
    material: "100% Recycled rPET Ripstop Fabric",
    sustainabilityScore: 91,
    carbonFootprint: "0.5 kg CO₂e",
    conventionalCarbon: "2.8 kg CO₂e",
    carbonValue: 0.5,
    rating: 4.7,
    reviews: 176,
    ecoTags: ["rPET Recycled", "Washable", "Zero Waste"],
    features: [
      "Folds neatly into an integrated palm-sized pouch",
      "Water-resistant and machine washable",
      "Reinforced French seams hold up to 12 kg",
      "Replaces hundreds of single-use plastic carry bags"
    ]
  },
  {
    id: "bg-03",
    name: "Organic Canvas Commuter Backpack (20L)",
    category: "Bags",
    subCategory: "Sustainable Backpacks",
    price: 2399,
    image: "images/prod-bg-03.jpg",
    description: "Weather-ready daily laptop backpack constructed from waxed 16oz organic cotton canvas with a recycled nylon interior and padded 15-inch sleeve.",
    material: "100% Organic Cotton Canvas & Recycled Nylon Lining",
    sustainabilityScore: 87,
    carbonFootprint: "2.9 kg CO₂e",
    conventionalCarbon: "9.5 kg CO₂e",
    carbonValue: 2.9,
    rating: 4.8,
    reviews: 131,
    ecoTags: ["Organic Canvas", "PFC-Free Wax", "Durable"],
    features: [
      "PFC-free plant-wax finish repels light rain",
      "Padded 15.6-inch laptop sleeve and dual bottle pockets",
      "Brass zippers and organic cotton shoulder straps",
      "Modular interior organization for campus or office"
    ]
  },
  {
    id: "bg-04",
    name: "Cork & Piñatex Crossbody Handbag",
    category: "Bags",
    subCategory: "Eco-Friendly Handbags",
    price: 1899,
    image: "images/prod-bg-04.jpg",
    description: "Sleek cruelty-free crossbody bag crafted from harvested cork bark and pineapple leaf fiber—offering a supple leather-like feel without animal or PVC inputs.",
    material: "Natural Cork & Pineapple Leaf Fiber (Piñatex)",
    sustainabilityScore: 93,
    carbonFootprint: "1.4 kg CO₂e",
    conventionalCarbon: "7.5 kg CO₂e",
    carbonValue: 1.4,
    rating: 4.8,
    reviews: 92,
    ecoTags: ["Vegan", "PVC-Free", "Plant Leather"],
    features: [
      "Harvested cork regenerates naturally without felling trees",
      "Water-repellent, lightweight, and wipe-clean surface",
      "Recycled cotton twill lining with zip pocket",
      "Detachable adjustable strap for shoulder or clutch carry"
    ]
  },
  {
    id: "bg-05",
    name: "Jute & Canvas Work Laptop Tote",
    category: "Bags",
    subCategory: "Jute Bags",
    price: 1199,
    image: "images/prod-bg-05.svg",
    description: "Structured everyday work tote pairing tightly woven natural jute with an organic canvas front pocket and bamboo toggle closure.",
    material: "Natural Jute & Organic Cotton Canvas",
    sustainabilityScore: 89,
    carbonFootprint: "1.1 kg CO₂e",
    conventionalCarbon: "4.6 kg CO₂e",
    carbonValue: 1.1,
    rating: 4.6,
    reviews: 84,
    ecoTags: ["Jute", "Organic Cotton", "Plastic-Free"],
    features: [
      "Fits laptops up to 15 inches plus charger and notebook",
      "Carved bamboo button & loop closure",
      "Water-based eco-friendly inner starch stiffening",
      "Interior key clip and zippered valuables pouch"
    ]
  },
  {
    id: "bg-06",
    name: "Upcycled Sailcloth Roll-Top Daypack",
    category: "Bags",
    subCategory: "Sustainable Backpacks",
    price: 2699,
    image: "images/prod-bg-06.svg",
    description: "Expandable 22L–28L roll-top backpack upcycled from retired marine canvas and fitted with recycled aluminum G-hook hardware.",
    material: "Upcycled Marine Canvas & Recycled Aluminum Hardware",
    sustainabilityScore: 90,
    carbonFootprint: "2.2 kg CO₂e",
    conventionalCarbon: "8.9 kg CO₂e",
    carbonValue: 2.2,
    rating: 4.9,
    reviews: 69,
    ecoTags: ["Upcycled", "Water-Resistant", "Zero Virgin Plastic"],
    features: [
      "Each pack features unique grain from reclaimed canvas",
      "Expandable roll-top adapts to commute or weekend travel",
      "Breathable quilted organic cotton back panel",
      "Plastic-free aluminum buckle hardware"
    ]
  },

  // -------------------- HOME & KITCHEN (6) --------------------
  {
    id: "hk-01",
    name: "Moso Bamboo Cutting & Serving Board Set",
    category: "Home & Kitchen",
    subCategory: "Bamboo Products",
    price: 849,
    image: "images/prod-hk-01.svg",
    description: "Two-piece reversible kitchen prep and charcuterie board set carved from fast-growing FSC-certified Moso bamboo and conditioned with organic beeswax.",
    material: "100% FSC-Certified Moso Bamboo",
    sustainabilityScore: 93,
    carbonFootprint: "0.9 kg CO₂e",
    conventionalCarbon: "3.4 kg CO₂e",
    carbonValue: 0.9,
    rating: 4.8,
    reviews: 163,
    ecoTags: ["FSC Bamboo", "Plastic-Free", "Antibacterial"],
    features: [
      "Knife-friendly cross-laminated bamboo surface",
      "Deep juice groove on prep side, smooth serving face on reverse",
      "Naturally low-porosity and free from formaldehyde glues",
      "Includes large (35x25cm) and medium (28x20cm) boards"
    ]
  },
  {
    id: "hk-02",
    name: "Beeswax Reusable Food Wraps (Pack of 4)",
    category: "Home & Kitchen",
    subCategory: "Reusable Kitchen Items",
    price: 549,
    image: "images/prod-hk-02.svg",
    description: "Washable, compostable alternative to single-use cling film—hand-coated organic cotton infused with beeswax, pine resin, and organic jojoba oil.",
    material: "Organic Cotton, Beeswax, Pine Resin & Jojoba Oil",
    sustainabilityScore: 95,
    carbonFootprint: "0.3 kg CO₂e",
    conventionalCarbon: "2.4 kg CO₂e",
    carbonValue: 0.3,
    rating: 4.9,
    reviews: 204,
    ecoTags: ["Zero Waste", "Compostable", "Cling-Film Free"],
    features: [
      "Molds naturally around bowls, fruit, and sandwiches with hand warmth",
      "Reusable for up to 12 months with cool-water rinsing",
      "Includes 1 Small, 2 Medium, and 1 Large wrap",
      "100% home-compostable at end of life"
    ]
  },
  {
    id: "hk-03",
    name: "Recycled Glass & Bamboo Pantry Jars (Set of 3)",
    category: "Home & Kitchen",
    subCategory: "Sustainable Storage Products",
    price: 1299,
    image: "images/prod-hk-03.svg",
    description: "Minimalist countertop canisters crafted from recycled borosilicate glass topped with silicone-sealed sustainably harvested bamboo lids.",
    material: "Recycled Borosilicate Glass & Bamboo Lids",
    sustainabilityScore: 88,
    carbonFootprint: "1.8 kg CO₂e",
    conventionalCarbon: "4.9 kg CO₂e",
    carbonValue: 1.8,
    rating: 4.8,
    reviews: 127,
    ecoTags: ["BPA-Free", "Plastic-Free Body", "Refill Ready"],
    features: [
      "Airtight food-grade seal keeps grains, coffee, and spices fresh",
      "Three versatile sizes: 600ml, 1000ml, and 1500ml",
      "Wide mouth for effortless refilling at zero-waste stores",
      "Dishwasher-safe glass vessels"
    ]
  },
  {
    id: "hk-04",
    name: "Coconut Coir & Bamboo Dish Brush Kit",
    category: "Home & Kitchen",
    subCategory: "Reusable Kitchen Items",
    price: 449,
    image: "images/prod-hk-04.svg",
    description: "Complete plastic-free sink kit featuring a long-handle bamboo pot brush, replaceable bristle head, and two compostable coconut coir scrub pads.",
    material: "Bamboo, Beechwood & Coconut Coir Fibers",
    sustainabilityScore: 96,
    carbonFootprint: "0.2 kg CO₂e",
    conventionalCarbon: "1.9 kg CO₂e",
    carbonValue: 0.2,
    rating: 4.7,
    reviews: 158,
    ecoTags: ["Microplastic-Free", "Compostable", "Zero Waste"],
    features: [
      "Eliminates synthetic nylon sponge microplastic runoff",
      "Non-scratch coconut fibers safe for cast iron and ceramic cookware",
      "Replaceable brush head minimizes material waste",
      "Cotton hanging loop for quick air-drying"
    ]
  },
  {
    id: "hk-05",
    name: "Organic Cotton Towels & Soy Candle Home Duo",
    category: "Home & Kitchen",
    subCategory: "Eco-Friendly Home Essentials",
    price: 999,
    image: "images/prod-hk-05.svg",
    description: "A thoughtful home refresh pairing two ultra-absorbent GOTS organic waffle-weave dish towels with a clean-burning eucalyptus-sage soy wax candle.",
    material: "GOTS Organic Cotton & 100% Natural Soy Wax in Recycled Glass",
    sustainabilityScore: 89,
    carbonFootprint: "1.2 kg CO₂e",
    conventionalCarbon: "4.1 kg CO₂e",
    carbonValue: 1.2,
    rating: 4.8,
    reviews: 109,
    ecoTags: ["Paraffin-Free", "Organic Cotton", "Reusable Vessel"],
    features: [
      "Paraffin-free soy wax with lead-free cotton wick (35-hr burn)",
      "Quick-drying organic cotton waffle texture",
      "Recycled amber jar designed for reuse as a planter or tumbler",
      "Infused with pure steam-distilled essential oils"
    ]
  },
  {
    id: "hk-06",
    name: "Woven Seagrass Nesting Storage Baskets (Set of 2)",
    category: "Home & Kitchen",
    subCategory: "Sustainable Storage Products",
    price: 1399,
    image: "images/prod-hk-06.svg",
    description: "Hand-plaited multi-purpose organizer baskets made from sun-dried natural seagrass—perfect for pantry shelves, linens, or living room storage.",
    material: "100% Sun-Dried Natural Seagrass & Jute Stitching",
    sustainabilityScore: 92,
    carbonFootprint: "0.8 kg CO₂e",
    conventionalCarbon: "4.3 kg CO₂e",
    carbonValue: 0.8,
    rating: 4.9,
    reviews: 118,
    ecoTags: ["Natural Fiber", "Artisan Made", "Plastic-Free"],
    features: [
      "Replaces synthetic polypropylene storage bins",
      "Reinforced braided side handles for easy lifting",
      "Nesting design saves space when not in use",
      "Breathable weave ideal for produce, towels, or pantry staples"
    ]
  }
];
