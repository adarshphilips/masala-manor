/* ==========================================================================
   MASALA MANOR — Authentic South Indian Menu Catalog
   ========================================================================== */

const MENU_CATEGORIES = [
  {
    id: "tiffin",
    name: "Tiffin & Dosas",
    note: "Stone-ground heirloom rice & lentil batters, fermented overnight"
  },
  {
    id: "starters",
    name: "Small Plates & Coastal",
    note: "Crisp temple-town nibbles & pepper-tossed Malabar bites"
  },
  {
    id: "curries",
    name: "Curries & Gravies",
    note: "Slow-simmered Chettinad, Travancore & Udupi heirloom recipes"
  },
  {
    id: "rice",
    name: "Rice, Biryanis & Breads",
    note: "Fragrant seeraga samba biryanis & flaky griddled flatbreads"
  },
  {
    id: "desserts",
    name: "Filter Coffee & Sweets",
    note: "Brass-poured Chikmagalur degree coffee & festive payasams"
  }
];

const MENU_ITEMS = [
  {
    id: "ghee-roast-masala-dosa",
    category: "tiffin",
    name: "Ghee Roast Masala Dosa",
    price: 340,
    description:
      "Lacy, golden fermented crepe glazed with cultured A2 ghee, filled with mustard-tempered potato masala, served with sambar and trio of chutneys.",
    tags: ["v", "gf"],
    spice: 1,
    signature: true
  },
  {
    id: "mysore-podi-dosa",
    category: "tiffin",
    name: "Mysore Garlic Podi Dosa",
    price: 370,
    description:
      "Crisp dosa brushed with fiery red chili-garlic chutney and roasted lentil gunpowder (podi), folded over buttered potato mash.",
    tags: ["v", "gf"],
    spice: 3,
    signature: true
  },
  {
    id: "benne-set-dosa",
    category: "tiffin",
    name: "Davangere Benne Set Dosa",
    price: 320,
    description:
      "Stack of three pillowy, spongy griddled dosas topped with white house-churned butter, coconut chutney, and aloo palya.",
    tags: ["v", "gf"],
    spice: 1,
    signature: false
  },
  {
    id: "kanchipuram-idli",
    category: "tiffin",
    name: "Kanchipuram Spiced Idli",
    price: 290,
    description:
      "Steamed heirloom rice cakes scented with crushed black pepper, cumin, dry ginger, curry leaves, and roasted cashews.",
    tags: ["v", "gf"],
    spice: 1,
    signature: false
  },
  {
    id: "appam-stew",
    category: "tiffin",
    name: "Palappam & Vegetable Ishtu",
    price: 390,
    description:
      "Two lacy-edged coconut-fermented hoppers paired with delicate Travancore stew simmered in first-press coconut milk and whole green cardamom.",
    tags: ["vg", "gf"],
    spice: 1,
    signature: true
  },
  {
    id: "rava-onion-uttapam",
    category: "tiffin",
    name: "Caramelized Onion Uttapam",
    price: 310,
    description:
      "Thick savory rice-lentil pancake griddled with shallots, green chilies, tomatoes, and fresh coriander leaves.",
    tags: ["vg", "gf"],
    spice: 2,
    signature: false
  },
  {
    id: "curry-leaf-cauliflower",
    category: "starters",
    name: "Gobi 65 Curry Leaf Roast",
    price: 360,
    description:
      "Crisp cauliflower florets tossed with Kashmiri chili paste, crushed garlic, yoghurt glaze, and blistered curry leaves.",
    tags: ["v"],
    spice: 2,
    signature: false
  },
  {
    id: "vazhaipoo-vadai",
    category: "starters",
    name: "Vazhaipoo Medu & Banana Blossom Fritters",
    price: 340,
    description:
      "Crunchy chana dal and minced banana blossom patties spiked with fennel, ginger, and shallots; paired with mint-coconut dip.",
    tags: ["vg", "gf"],
    spice: 2,
    signature: true
  },
  {
    id: "malabar-prawn-roast",
    category: "starters",
    name: "Malabar Pepper Prawn Roast",
    price: 590,
    description:
      "Wild tiger prawns seared in wood-pressed coconut oil with Tellicherry black pepper, caramelized shallots, and kokum.",
    tags: ["gf"],
    spice: 3,
    signature: true
  },
  {
    id: "chicken-chukka",
    category: "starters",
    name: "Madurai Chicken Chukka",
    price: 520,
    description:
      "Slow-roasted free-range chicken morsels coated in freshly pounded coriander, fennel, cinnamon, and dried Ramnad chilies.",
    tags: ["gf"],
    spice: 3,
    signature: false
  },
  {
    id: "rasam-shots",
    category: "starters",
    name: "Pepper Tomato Rasam Elixir",
    price: 220,
    description:
      "Warm, tangy tamarind and heirloom tomato broth infused with crushed black pepper, cumin, garlic, and roasted asafoetida.",
    tags: ["vg", "gf"],
    spice: 2,
    signature: false
  },
  {
    id: "paneer-ghee-roast",
    category: "starters",
    name: "Kundapur Paneer Ghee Roast",
    price: 440,
    description:
      "Artisanal cottage cheese cubes caramelized in Byadagi red chili masala, tangy tamarind, and golden clarified butter.",
    tags: ["v", "gf"],
    spice: 2,
    signature: true
  },
  {
    id: "chettinad-chicken",
    category: "curries",
    name: "Chettinad Milagu Chicken",
    price: 580,
    description:
      "Signature Karaikudi curry simmered with roasted kalpasi (stone flower), star anise, shallots, fresh coconut, and black pepper.",
    tags: ["gf"],
    spice: 3,
    signature: true
  },
  {
    id: "alleppey-fish-curry",
    category: "curries",
    name: "Alleppey Mango Fish Curry",
    price: 640,
    description:
      "Coastal sea bass poached gently in raw green mango, turmeric, fenugreek, and rich creamy coconut milk.",
    tags: ["gf"],
    spice: 2,
    signature: true
  },
  {
    id: "ennegayi-brinjal",
    category: "curries",
    name: "North Karnataka Ennegayi",
    price: 430,
    description:
      "Baby purple eggplants stuffed with roasted peanut, sesame, dry copra, and jaggery masala in a velvety tangy gravy.",
    tags: ["vg", "gf"],
    spice: 2,
    signature: false
  },
  {
    id: "avial-kerala",
    category: "curries",
    name: "Travancore Seasonal Avial",
    price: 420,
    description:
      "Medley of drumstick, raw banana, yam, and beans folded into coarsely ground coconut-cumin paste, finished with raw coconut oil.",
    tags: ["v", "gf"],
    spice: 1,
    signature: false
  },
  {
    id: "mutton-varuval-curry",
    category: "curries",
    name: "Kongunadu Lamb Kulambu",
    price: 680,
    description:
      "Tender slow-braised lamb on the bone in an aromatic gravy of roasted small onions, poppy seeds, and temple spices.",
    tags: ["gf"],
    spice: 3,
    signature: true
  },
  {
    id: "kara-kuzhambu",
    category: "curries",
    name: "Smoked Shallot Vatha Kuzhambu",
    price: 410,
    description:
      "Bold and tangy aged-tamarind reduction studded with sundried turkey berries, pearl onions, and gingelly oil.",
    tags: ["vg", "gf"],
    spice: 2,
    signature: false
  },
  {
    id: "dindigul-biryani",
    category: "rice",
    name: "Dindigul Seeraga Samba Biryani",
    price: 620,
    description:
      "Short-grain aromatic rice layered with spiced tender chicken, fresh mint, coriander, and whole spices; served with onion raita and salna.",
    tags: ["gf"],
    spice: 2,
    signature: true
  },
  {
    id: "jackfruit-biryani",
    category: "rice",
    name: "Malabar Tender Jackfruit Biryani",
    price: 510,
    description:
      "Slow-cooked young jackfruit layered with saffron-kissed jeerakasala rice, fried shallots, golden cashews, and raisins.",
    tags: ["v", "gf"],
    spice: 2,
    signature: true
  },
  {
    id: "bisi-bele-bath",
    category: "rice",
    name: "Heirloom Bisi Bele Bath",
    price: 400,
    description:
      "Comforting Mysore one-pot dish of rice, toor dal, seasonal vegetables, and house-roasted spice blend finished with ghee and kara boondi.",
    tags: ["v", "gf"],
    spice: 2,
    signature: false
  },
  {
    id: "malabar-parotta",
    category: "rice",
    name: "Flaky Malabar Parotta (2 pcs)",
    price: 180,
    description:
      "Hand-tossed, multi-layered golden flatbread crisped on a seasoned iron tawa until cloud-soft inside.",
    tags: ["v"],
    spice: 0,
    signature: false
  },
  {
    id: "curd-rice",
    category: "rice",
    name: "Temple Curd Rice & Pickle",
    price: 300,
    description:
      "Silky mashed rice folded with thick house curd, pomegranate jewels, tempered mustard, green chili, and mango thokku.",
    tags: ["v", "gf"],
    spice: 0,
    signature: false
  },
  {
    id: "ragi-rotti",
    category: "rice",
    name: "Spiced Ragi & Dill Rotti",
    price: 230,
    description:
      "Rustic finger-millet flatbread patted with fresh dill leaves, onions, and sesame seeds; served with spiced chutney.",
    tags: ["vg", "gf"],
    spice: 1,
    signature: false
  },
  {
    id: "degree-filter-coffee",
    category: "desserts",
    name: "Chikmagalur Degree Filter Coffee",
    price: 190,
    description:
      "Single-estate Peaberry roast slow-dripped through brass percolator with chicory, pulled high into frothy rich milk in a brass davara.",
    tags: ["v", "gf"],
    spice: 0,
    signature: true
  },
  {
    id: "ada-pradhaman",
    category: "desserts",
    name: "Warm Ada Pradhaman",
    price: 290,
    description:
      "Velvety Kerala dessert of handmade rice flakes simmered in dark palm jaggery, creamy coconut milk, ghee-roasted coconut slivers, and cardamom.",
    tags: ["vg", "gf"],
    spice: 0,
    signature: true
  },
  {
    id: "elaneer-payasam",
    category: "desserts",
    name: "Chilled Elaneer Payasam",
    price: 310,
    description:
      "Delicate tender coconut pudding chilled with reduced milk, coconut flesh ribbons, and toasted pistachio dust.",
    tags: ["v", "gf"],
    spice: 0,
    signature: false
  },
  {
    id: "mysore-pak",
    category: "desserts",
    name: "Royal Melt-in-Mouth Mysore Pak",
    price: 260,
    description:
      "Warm gram-flour fudge enriched with pure cow ghee and cane sugar, lightly perfumed with green cardamom.",
    tags: ["v", "gf"],
    spice: 0,
    signature: false
  },
  {
    id: "nannari-sarbath",
    category: "desserts",
    name: "Nannari Root & Basil Seed Sherbet",
    price: 170,
    description:
      "Refreshing coastal cooler brewed with wild sarsaparilla root extract, fresh lime juice, and soaked sabja seeds.",
    tags: ["vg", "gf"],
    spice: 0,
    signature: false
  },
  {
    id: "sulaimani-tea",
    category: "desserts",
    name: "Spiced Malabar Sulaimani Tea",
    price: 150,
    description:
      "Amber black tea gently steeped with cinnamon bark, clove, crushed cardamom, mint, and a whisper of lemon.",
    tags: ["vg", "gf"],
    spice: 0,
    signature: false
  }
];
