export interface Product {
  id: string;
  category: string;
  vendor: 'Zamzam Mall' | 'Brico Zamzam';
  title: string;
  price: number;
  rating: number;
  reviews: number;
  image_url: string;
  badge: string | null;
  description?: string;
}

export const ALL_PRODUCTS: Product[] = [
  // ── PARFUM & BAKHOUR ──────────────────────────────────────────────────────
  { id:'p1', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Mabkhara Dorée Artisanale', price:65, rating:4.9, reviews:87,
    image_url:'https://images.unsplash.com/photo-1733594113118-add313effd2e?w=600&q=80',
    badge:'Premium', description:'Brûle-parfum en métal doré, style oriental classique.' },
  { id:'p2', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Mabkhara Argentée Sphérique', price:39, rating:4.7, reviews:134,
    image_url:'https://yac-shop.com/wp-content/uploads/2024/05/2PACK.jpg',
    badge:null, description:'Brûle-parfum en métal argenté, forme sphérique élégante.' },
  { id:'p3', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Lattafa Luxe Air Freshener 300ml', price:35, rating:4.8, reviews:213,
    image_url:'https://images.unsplash.com/photo-1705936119725-f893c63ce939?w=600&q=80',
    badge:'Best Seller', description:'Spray d\'ambiance Lattafa, parfum oud et musc.' },
  { id:'p4', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Oud Abyad Spray 300ml', price:80, rating:4.9, reviews:98,
    image_url:'https://images.unsplash.com/photo-1640869116016-93c00ba94b28?w=600&q=80',
    badge:'Nouveau', description:'Spray oud blanc raffiné, longue tenue.' },
  { id:'p5', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Mabkhara Feuilles Dorées', price:99, rating:4.8, reviews:56,
    image_url:'https://images.unsplash.com/photo-1733594113118-add313effd2e?w=600&q=80',
    badge:null, description:'Décoration florale en métal doré.' },
  { id:'p6', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Sheikh Al Emarat Spray', price:35, rating:4.6, reviews:176,
    image_url:'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80',
    badge:'Promo', description:'Air freshener premium aux notes orientales.' },
  { id:'p7', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Bakhour Oud Cambodi 50g', price:119, rating:5.0, reviews:42,
    image_url:'https://images.unsplash.com/photo-1636396279298-021f7ec515e3?w=600&q=80',
    badge:'Premium', description:'Bakhour naturel de qualité supérieure.' },
  { id:'p8', category:'Parfum & Bakhour', vendor:'Zamzam Mall', title:'Set 3 Mabakhir Petit Format', price:110, rating:4.7, reviews:63,
    image_url:'https://images.unsplash.com/photo-1771250042399-c7ffc3e4d814?fm=jpg&q=80&w=600&auto=format&fit=crop',
    badge:null, description:'Coffret de 3 brûle-parfums miniatures assortis.' },

  // ── CUISINE & ART DE LA TABLE ─────────────────────────────────────────────
  { id:'c1', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Service à Thé Doré Marocain 12 pcs', price:337, rating:4.9, reviews:74, image_url:'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=600&q=80', badge:'Premium', description:'Théière + 6 verres colorés sur plateau doré gravé.' },
  { id:'c2', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Service de Table Porcelaine Papillon', price:397, rating:4.8, reviews:51, image_url:'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80', badge:'Artisanal', description:'Service 24 pièces décor papillons, porcelaine fine.' },
  { id:'c3', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Service à Thé Zèbre Doré 12 pcs', price:365, rating:4.7, reviews:38, image_url:'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80', badge:null, description:'Design zèbre noir et or, théière + 6 verres.' },
  { id:'c4', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Tagine en Céramique Peint à la Main', price:210, rating:4.8, reviews:57, image_url:'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80', badge:'Artisanal', description:'Tagine authentique peint à la main, Safi.' },
  { id:'c5', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Plateau Doré avec Poignées Sculptées', price:185, rating:4.9, reviews:47, image_url:'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=600&q=80', badge:null, description:'Plateau de service en métal doré, ornements floraux.' },
  { id:'c6', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Verres à Thé Colorés Assortis (6 pcs)', price:90, rating:4.7, reviews:112, image_url:'https://images.unsplash.com/photo-1554141697-bbaae0ea6438?w=600&q=80', badge:'Populaire', description:'6 verres marocains colorés décor dorés.' },
  { id:'c7', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Service Soupe Floral Rouge 12 pcs', price:365, rating:4.6, reviews:29, image_url:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80', badge:null, description:'Soupière + bols assortis décor floral rouge et or.' },
  { id:'c8', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Théière Marocaine Dorée Xl', price:150, rating:4.9, reviews:84, image_url:'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&q=80', badge:'Premium', description:'Grande théière marocaine en métal doré poli.' },
  { id:'c9', category:'Cuisine & Art de la Table', vendor:'Zamzam Mall', title:'Couscousier Inox 10L', price:280, rating:4.5, reviews:93, image_url:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', badge:null, description:'Couscousier professionnel en inox brossé.' },

  // ── ÉLECTROMÉNAGER ────────────────────────────────────────────────────────
  { id:'e1', category:'Électroménager', vendor:'Zamzam Mall', title:'Machine à Café Expresso Pro', price:1250, rating:4.9, reviews:201, image_url:'https://images.unsplash.com/photo-1570486916327-2f58dbcb4e35?w=600&q=80', badge:'Premium', description:'Machine espresso 15 bar, buse vapeur, réservoir 1.8L.' },
  { id:'e2', category:'Électroménager', vendor:'Zamzam Mall', title:'Robot Cuiseur Multifonction 5L', price:899, rating:4.6, reviews:134, image_url:'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=600&q=80', badge:'Best Seller', description:'Robot cuiseur 12 programmes, écran tactile.' },
  { id:'e3', category:'Électroménager', vendor:'Zamzam Mall', title:'Friteuse Sans Huile 5.5L', price:550, rating:4.7, reviews:88, image_url:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', badge:null, description:'Air fryer 1700W, cuisson 360° sans huile.' },
  { id:'e4', category:'Électroménager', vendor:'Zamzam Mall', title:'Mixeur Blender Professionnel 1200W', price:420, rating:4.5, reviews:67, image_url:'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&q=80', badge:null, description:'Blender haute puissance, pichet en verre 2L.' },
  { id:'e5', category:'Électroménager', vendor:'Zamzam Mall', title:'Grille-Pain 4 Tranches Inox', price:195, rating:4.4, reviews:142, image_url:'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&q=80', badge:'Promo', description:'Grille-pain XXL inox, 6 niveaux de cuisson.' },
  { id:'e6', category:'Électroménager', vendor:'Zamzam Mall', title:'Aspirateur Balai Sans Fil 2400W', price:780, rating:4.8, reviews:56, image_url:'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&q=80', badge:null, description:'Aspirateur rechargeable, autonomie 45min.' },

  // ── DÉCORATION & MAISON ───────────────────────────────────────────────────
  { id:'d1', category:'Décoration & Maison', vendor:'Zamzam Mall', title:'Lanterne Orientale Cuivre Grande', price:185, rating:4.9, reviews:47, image_url:'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=600&q=80', badge:'Premium', description:'Lanterne suspendue en cuivre martelé, H60cm.' },
  { id:'d2', category:'Décoration & Maison', vendor:'Zamzam Mall', title:'Tapis Berbère Beni Ourain 200x300', price:890, rating:5.0, reviews:29, image_url:'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80', badge:'Exclusif', description:'Tapis laine naturelle, motifs géométriques berbères.' },
  { id:'d3', category:'Décoration & Maison', vendor:'Zamzam Mall', title:'Miroir Marocain Fer Forgé Ø80cm', price:320, rating:4.8, reviews:62, image_url:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80', badge:'Artisanal', description:'Miroir rond entouré de fer forgé travaillé à la main.' },
  { id:'d4', category:'Décoration & Maison', vendor:'Zamzam Mall', title:'Coussin Brodé Fassi (lot de 2)', price:135, rating:4.6, reviews:88, image_url:'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=80', badge:null, description:'Coussins décoratifs en velours brodé, 45x45cm.' },
  { id:'d5', category:'Décoration & Maison', vendor:'Zamzam Mall', title:'Vase Céramique de Safi Bleu & Blanc', price:240, rating:4.7, reviews:34, image_url:'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600&q=80', badge:'Artisanal', description:'Vase artisanal de Safi, motifs bleu de Fès.' },
  { id:'d6', category:'Décoration & Maison', vendor:'Zamzam Mall', title:'Tableau Zellige Multicolore 50x50', price:450, rating:4.8, reviews:21, image_url:'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&q=80', badge:'Exclusif', description:'Tableau mosaïque zellige, fait main à Fès.' },

  // ── BIJOUX & LUXE ──────────────────────────────────────────────────────────
  { id:'j1', category:'Bijoux & Luxe', vendor:'Zamzam Mall', title:'Bracelet Argent Berbère Gravé', price:450, rating:4.9, reviews:73, image_url:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', badge:'Premium', description:'Bracelet massif en argent 925, gravures berbères.' },
  { id:'j2', category:'Bijoux & Luxe', vendor:'Zamzam Mall', title:'Collier Ambre & Argent Fassi', price:680, rating:5.0, reviews:31, image_url:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80', badge:'Artisanal', description:'Collier ambre naturel monté sur argent sterling.' },
  { id:'j3', category:'Bijoux & Luxe', vendor:'Zamzam Mall', title:'Bague Filigrane Or Marocain 18K', price:1100, rating:4.8, reviews:18, image_url:'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', badge:'Luxe', description:'Bague en or 18K travail filigrane traditionnel.' },
  { id:'j4', category:'Bijoux & Luxe', vendor:'Zamzam Mall', title:'Boucles d\'Oreilles Khamsa Argent', price:290, rating:4.7, reviews:52, image_url:'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', badge:null, description:'Boucles en argent pendentif main de Fatima.' },

  // ── HYGIÈNE & ENTRETIEN ───────────────────────────────────────────────────
  { id:'h1', category:'Hygiène & Entretien', vendor:'Zamzam Mall', title:'Savon Beldi Artisanal Argan 500g', price:45, rating:4.8, reviews:245, image_url:'https://images.unsplash.com/photo-1556228841-a3c527ebefe5?w=600&q=80', badge:'Naturel', description:'Savon noir marocain à l\'huile d\'argan, hydratant.' },
  { id:'h2', category:'Hygiène & Entretien', vendor:'Zamzam Mall', title:'Kit Hammam Complet 5 pièces', price:195, rating:4.7, reviews:112, image_url:'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80', badge:'Best Seller', description:'Gant kessa, savon beldi, huile d\'argan, kessa de bain.' },
  { id:'h3', category:'Hygiène & Entretien', vendor:'Zamzam Mall', title:'Diffuseur Huile Essentielle Électrique', price:120, rating:4.6, reviews:189, image_url:'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=600&q=80', badge:null, description:'Diffuseur ultrasonique 300ml, lumière ambiance.' },
  { id:'h4', category:'Hygiène & Entretien', vendor:'Zamzam Mall', title:'Huile d\'Argan Pure Bio 100ml', price:85, rating:5.0, reviews:321, image_url:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80', badge:'Naturel', description:'Huile d\'argan 100% pure, certifiée bio.' },
  { id:'h5', category:'Hygiène & Entretien', vendor:'Zamzam Mall', title:'Eau de Rose Naturelle de Kelaat M\'Gouna 250ml', price:55, rating:4.9, reviews:178, image_url:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', badge:'Naturel', description:'Eau florale de rose cueillie dans la Vallée des Roses.' },

  // ── BRICO ZAMZAM ──────────────────────────────────────────────────────────
  { id:'b1', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Perceuse Visseuse Sans Fil 18V', price:380, rating:4.7, reviews:156, image_url:'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80', badge:'Best Seller', description:'Perceuse Li-Ion 18V, 2 batteries, coffret.' },
  { id:'b2', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Coffret Outils 108 Pièces Pro', price:550, rating:4.9, reviews:98, image_url:'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&q=80', badge:'Premium', description:'Mallette 108 outils acier chromé, coffret rigide.' },
  { id:'b3', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Scie Circulaire 185mm 1200W', price:720, rating:4.6, reviews:64, image_url:'https://images.unsplash.com/photo-1593620659949-19f1483f9a8e?w=600&q=80', badge:null, description:'Scie circulaire professionnelle, lame carbure.' },
  { id:'b4', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Niveau Laser Automatique 360°', price:430, rating:4.8, reviews:77, image_url:'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&q=80', badge:'Pro', description:'Laser rotatif 360°, portée 20m, trépied inclus.' },
  { id:'b5', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Ponceuse Orbitale 300W', price:290, rating:4.5, reviews:43, image_url:'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80', badge:null, description:'Ponceuse excentrique 125mm, collecteur de poussière.' },
  { id:'b6', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Luminaire Plafonnier LED 36W', price:160, rating:4.6, reviews:201, image_url:'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&q=80', badge:'Promo', description:'Plafonnier LED rond 36W, lumière froide 6500K.' },
  { id:'b7', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Robinet Mitigeur Salle de Bain Chromé', price:245, rating:4.4, reviews:88, image_url:'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80', badge:null, description:'Mitigeur lavabo chromé, cartouche céramique.' },
  { id:'b8', category:'Bricolage & Outils', vendor:'Brico Zamzam', title:'Kit Jardinage Complet 8 Outils', price:185, rating:4.5, reviews:67, image_url:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80', badge:null, description:'Kit jardinage: bêche, râteau, transplantoir, gants...' },
];
