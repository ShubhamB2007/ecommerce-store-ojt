/* =========================================================
   WC26 STORE — product data
   This is our "database" for the project. Since this is a
   static site (no backend), all products are hardcoded here
   as a plain JavaScript array of objects.

   📷 WHERE TO PUT YOUR IMAGES
   Create/keep your image files inside the /images folder like this:

     images/hero/hero-banner.jpg
     images/categories/jerseys.jpg
     images/categories/boots.jpg
     images/categories/footballs.jpg
     images/jerseys/argentina-1.jpg  (and -2, -3 for gallery)
     images/jerseys/portugal-1.jpg
     images/jerseys/brazil-1.jpg
     images/boots/messi-1.jpg
     images/boots/ronaldo-1.jpg
     images/boots/neymar-1.jpg
     images/footballs/trionda-1.jpg
     images/footballs/alrihla-1.jpg
     images/footballs/jabulani-1.jpg

   Then just replace the placeholder URL strings below with your
   own path, e.g. change:
     image: "https://placehold.co/600x600/1f2020/b1e804?text=Argentina"
   to:
     image: "images/jerseys/argentina-1.jpg"

   Until you add real images, the placehold.co links below will
   keep the site looking themed (dark background + green text)
   so everything still works out of the box.
   ========================================================= */

const PRODUCTS = [
  // ---------------- JERSEYS ----------------
  {
    id: 1,
    name: "Argentina 2026 Home Jersey",
    category: "jerseys",
    price: 89.99,
    oldPrice: 109.99,
    image: "https://assets.adidas.com/images/w_600,f_auto,q_auto/20f23eb7f4df4dd4958601c064ffa0d8_9366/Argentina_26_Home_Jersey_White_JM8396_01_laydown.jpg",
    gallery: [
      "https://assets.adidas.com/images/w_600,f_auto,q_auto/20f23eb7f4df4dd4958601c064ffa0d8_9366/Argentina_26_Home_Jersey_White_JM8396_01_laydown.jpg",
      "https://pelesoccer.com/cdn/shop/files/KA8117_2_APPAREL_Photography_BackCenterView_white.jpg?v=1768243582&width=2400",
      "https://soccerlocker.ca/cdn/shop/files/JM5897_16_APPAREL_Photography_HeroMrktngView3.jpg?v=1762534784&width=2000"
    ],
    description: "The official Argentina home jersey for the 2026 World Cup. Lightweight, breathable fabric built to perform on matchday and look sharp on the street.",
    specs: {
      "Brand": "Adidas",
      "Team": "Argentina National Team",
      "Fit": "Slim Fit",
      "Material": "100% Recycled Polyester (HEAT.RDY)",
      "Sleeve": "Short Sleeve",
      "Available Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash cold, do not iron print"
    }
  },
  {
    id: 2,
    name: "Portugal 2026 Home Jersey",
    category: "jerseys",
    price: 89.99,
    oldPrice: 109.99,
    image: "https://limitededt.in/cdn/shop/files/78814177-1.jpg?v=1775723309&width=2048",
    gallery: [
      "https://limitededt.in/cdn/shop/files/78814177-1.jpg?v=1775723309&width=2048",
      "https://limitededt.in/cdn/shop/files/78814177-2.jpg?v=1775723309&width=1200",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLIPvZjA6dp7CX62zBZSZqyPJ_Ysu9t4-aZu0IbyCA_kgKfKpwOi-W-8s&s=10"
    ],
    description: "The official Portugal home jersey for the 2026 World Cup, featuring the classic red and green crest in a modern, athletic cut.",
    specs: {
      "Brand": "Nike",
      "Team": "Portugal National Team",
      "Fit": "Athletic Fit",
      "Material": "Recycled Polyester (Dri-FIT ADV)",
      "Sleeve": "Short Sleeve",
      "Available Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash cold, do not iron print"
    }
  },
  {
    id: 3,
    name: "Brazil 2026 Home Jersey",
    category: "jerseys",
    price: 94.99,
    oldPrice: 114.99,
    image: "https://i0.wp.com/www.copycatz.in/wp-content/uploads/2026/04/brazil-2026-home-fifa-jersey.webp?fit=1200%2C1200&ssl=1",
    gallery: [
      "https://i0.wp.com/www.copycatz.in/wp-content/uploads/2026/04/brazil-2026-home-fifa-jersey.webp?fit=1200%2C1200&ssl=1",
      "https://limitededt.in/cdn/shop/files/IF7054-724-2.jpg?v=1777271353&width=1200",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTNO2b6NDQnKxjbQ_vD0pi_-eteWna1QrlEerw-OQbuH9VRabCyKR9l-U&s=10"
    ],
    description: "The iconic Brazil yellow home jersey for the 2026 World Cup. A timeless design representing five-time world champions.",
    specs: {
      "Brand": "Nike",
      "Team": "Brazil National Team",
      "Fit": "Slim Fit",
      "Material": "Recycled Polyester (Dri-FIT ADV)",
      "Sleeve": "Short Sleeve",
      "Available Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash cold, do not iron print"
    }
  },
    {
    id: 10,
    name: "France 2026 Home Jersey",
    category: "jerseys",
    price: 89.99,
    oldPrice: 109.99,
    image: "https://limitededt.in/cdn/shop/files/IB5300-480-1.jpg?v=1777877912&width=2048",
    gallery: [
      "https://limitededt.in/cdn/shop/files/IB5300-480-1.jpg?v=1777877912&width=2048",
      "https://limitededt.in/cdn/shop/files/IB5300-480-2.jpg?v=1777877912&width=1200",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHCymuQyp5tbFyqTdAUvkz09GqBq3DyRuUR0Ogy5elCQ&s=10"
    ],
    description: "The France 2026 home jersey combines classic French football heritage with modern performance technology, designed for comfort on and off the pitch.",
    specs: {
      "Brand": "Nike",
      "Team": "France National Team",
      "Fit": "Athletic Fit",
      "Material": "Recycled Polyester (Dri-FIT ADV)",
      "Sleeve": "Short Sleeve",
      "Available Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash cold, do not iron print"
    }
  },

  // ---------------- BOOTS ----------------
  {
    id: 4,
    name: "Adidas X Crazyfast — Messi Edition",
    category: "boots",
    price: 219.99,
    oldPrice: 249.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9-CkpvWsIuUQ5GDsZiAMzAQ5xSRNp441Er5xjer_qBrEw5qvMs4134SA&s=10",
    // gallery: [
    //   "https://placehold.co/600x600/1f2020/b1e804?text=Messi+Boots+Side",
    //   "https://placehold.co/600x600/1f2020/d60004?text=Messi+Boots+Sole",
    //   "https://placehold.co/600x600/1f2020/ffffff?text=Messi+Boots+Top"
    // ],
    description: "Built for speed and close control, the Crazyfast Messi Edition is designed for explosive acceleration and pinpoint dribbling.",
    specs: {
      "Brand": "Adidas",
      "Player Edition": "Lionel Messi",
      "Upper Material": "Speedmesh Synthetic",
      "Sole": "Firm Ground (FG)",
      "Closure": "Laceless Sock-Fit Collar",
      "Available Sizes": "UK 6 - UK 12",
      "Weight": "190g (per boot, size UK 9)"
    }
  },
  {
    id: 5,
    name: "Nike Mercurial — Ronaldo Edition",
    category: "boots",
    price: 229.99,
    oldPrice: 259.99,
    image: "https://www.fubiz.net/wp-content/uploads/2016/12/christianoronaldo1.jpg",
    // gallery: [
    //   "https://placehold.co/600x600/1f2020/b1e804?text=Ronaldo+Boots+Side",
    //   "https://placehold.co/600x600/1f2020/d60004?text=Ronaldo+Boots+Sole",
    //   "https://placehold.co/600x600/1f2020/ffffff?text=Ronaldo+Boots+Top"
    // ],
    description: "The Mercurial Ronaldo Edition is engineered for explosive sprints and a locked-in fit, built for players who live for top speed.",
    specs: {
      "Brand": "Nike",
      "Player Edition": "Cristiano Ronaldo (CR7)",
      "Upper Material": "Engineered Mesh",
      "Sole": "Firm Ground (FG)",
      "Closure": "Dynamic Fit Lace Collar",
      "Available Sizes": "UK 6 - UK 12",
      "Weight": "195g (per boot, size UK 9)"
    }
  },
  {
    id: 6,
    name: "Puma Future — Neymar Jr Edition",
    category: "boots",
    price: 199.99,
    oldPrice: 229.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt9jwyYCVUzbi01tT4S8PekhuKj36m8XLdeaCE0WiSQQG7AdZ4TR7RkFs&s=10",
    // gallery: [
    //   "https://placehold.co/600x600/1f2020/b1e804?text=Neymar+Boots+Side",
    //   "https://placehold.co/600x600/1f2020/d60004?text=Neymar+Boots+Sole",
    //   "https://placehold.co/600x600/1f2020/ffffff?text=Neymar+Boots+Top"
    // ],
    description: "The Future Neymar Jr Edition is built for creativity and flair, with an adaptive fit cage designed for sharp cuts and skill moves.",
    specs: {
      "Brand": "Puma",
      "Player Edition": "Neymar Jr",
      "Upper Material": "FUZIONFIT+ Compression Band",
      "Sole": "Firm Ground (FG)",
      "Closure": "Lace-Up",
      "Available Sizes": "UK 6 - UK 12",
      "Weight": "200g (per boot, size UK 9)"
    }
  },
    {
    id: 11,
    name: "Nike Phantom GX II Elite",
    category: "boots",
    price: 214.99,
    oldPrice: 244.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpXOwKluA3WQQAPqj-YzNUeJDQNJmnPNZaqxlYa-P5RdcR1JqItGwbQzo&s=10",
    // gallery: [
    //   "",
    //   "",
    //   ""
    // ],
    description: "Built for precision and control, the Phantom GX II Elite features a grippy upper and responsive soleplate for elite-level performance.",
    specs: {
      "Brand": "Nike",
      "Upper Material": "Gripknit Synthetic",
      "Sole": "Firm Ground (FG)",
      "Closure": "Lace-Up",
      "Available Sizes": "UK 6 - UK 12",
      "Weight": "200g (per boot, size UK 9)"
    }
  },

  // ---------------- FOOTBALLS ----------------
  {
    id: 7,
    name: "Adidas Trionda — 2026 Official Match Ball",
    category: "footballs",
    price: 159.99,
    oldPrice: 179.99,
    image: "https://assets.adidas.com/images/w_500,f_auto,q_auto/9d6ea8a996cf41449a37d5f8346f8d33_faec/FIFA_World_Cup_26tm_Trionda_Competition_Ball_White_JD8031_db02_standard.tiff.jpg",
    // gallery: [
    //   "https://placehold.co/600x600/1f2020/b1e804?text=Trionda+Front",
    //   "https://placehold.co/600x600/1f2020/d60004?text=Trionda+Panel",
    //   "https://placehold.co/600x600/1f2020/ffffff?text=Trionda+Box"
    // ],
    description: "The official match ball of the 2026 FIFA World Cup, hosted across the USA, Mexico, and Canada. A 3-panel design representing the three host nations.",
    specs: {
      "Brand": "Adidas",
      "Tournament": "FIFA World Cup 2026 (USA / Mexico / Canada)",
      "Size": "5",
      "Material": "Thermally Bonded Synthetic Panels",
      "Weight": "430g",
      "Year": "2026"
    }
  },
  {
    id: 8,
    name: "Adidas Al Rihla — 2022 Official Match Ball",
    category: "footballs",
    price: 129.99,
    oldPrice: 149.99,
    image: "https://scssports.in/cdn/shop/files/Untitleddesign_3_d3c7faa4-0603-4bb5-b4e8-6f0d856381e9.jpg?v=1761912718&width=1200",
    // gallery: [
    //   "https://placehold.co/600x600/1f2020/b1e804?text=Al+Rihla+Front",
    //   "https://placehold.co/600x600/1f2020/d60004?text=Al+Rihla+Panel",
    //   "https://placehold.co/600x600/1f2020/ffffff?text=Al+Rihla+Box"
    // ],
    description: "The official match ball of the 2022 FIFA World Cup in Qatar. \"Al Rihla\" means \"the journey\" in Arabic, inspired by Qatari culture and architecture.",
    specs: {
      "Brand": "Adidas",
      "Tournament": "FIFA World Cup 2022 (Qatar)",
      "Size": "5",
      "Material": "Thermally Bonded Synthetic Panels",
      "Weight": "425g",
      "Year": "2022"
    }
  },
  {
    id: 9,
    name: "Adidas Jabulani — 2010 Official Match Ball",
    category: "footballs",
    price: 99.99,
    oldPrice: 119.99,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGG-KCh_-aQl9DNcfzMAWsXZwllwigqo_zVHSqAszrSS0Y511NeWV2YfI&s=10",
    // gallery: [
    //   "https://placehold.co/600x600/1f2020/b1e804?text=Jabulani+Front",
    //   "https://placehold.co/600x600/1f2020/d60004?text=Jabulani+Panel",
    //   "https://placehold.co/600x600/1f2020/ffffff?text=Jabulani+Box"
    // ],
    description: "The official match ball of the 2010 FIFA World Cup in South Africa. \"Jabulani\" means \"to celebrate\" in Zulu, built with just 8 thermally bonded panels.",
    specs: {
      "Brand": "Adidas",
      "Tournament": "FIFA World Cup 2010 (South Africa)",
      "Size": "5",
      "Material": "8-Panel Thermally Bonded Synthetic",
      "Weight": "440g",
      "Year": "2010"
    }
  },
  {
  id: 12,
  name: "Adidas Telstar 18 — 2018 Official Match Ball",
  category: "footballs",
  price: 119.99,
  oldPrice: 139.99,
  image: "https://www.soccerbox.com/media/catalog/product/cache/9d14d56c606ce6e31fa44a7bf9aa05c5/t/e/telstar-adidas-official-match-ball-front.jpg",
  // gallery: [
  //   "",
  //   "",
  //   ""
  // ],
  description: "The official match ball of the 2018 FIFA World Cup in Russia. Inspired by the iconic Telstar design from the 1970 World Cup, updated with modern panel technology.",
  specs: {
    "Brand": "Adidas",
    "Tournament": "FIFA World Cup 2018 (Russia)",
    "Size": "5",
    "Material": "Thermally Bonded Synthetic Panels",
    "Weight": "430g",
    "Year": "2018"
  }
}
];