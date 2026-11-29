/* ArtShop - JavaScript avec des fonctions et des instructions simples */

/* 1) Les produits */
var produits = [
{
"id": 1,
"nom": "Coffret de crayons de couleur",
"tech": "Dessin",
"prix": 23.4,
"img": "1000051376.jpg",
"vedette": true,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 2,
"nom": "Collection de crayons multicolores",
"tech": "Dessin",
"prix": 27.9,
"img": "1000051377.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 3,
"nom": "Coffret de marqueurs colorés",
"tech": "Dessin",
"prix": 32.4,
"img": "1000051378.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 4,
"nom": "Mini pots de peinture",
"tech": "Peinture",
"prix": 36.9,
"img": "1000051379.jpg",
"vedette": false,
"court": "Un article de notre sélection peinture, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Peinture",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 5,
"nom": "Coffret de marqueurs",
"tech": "Dessin",
"prix": 41.4,
"img": "1000051380.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 6,
"nom": "Coffret de crayons métallisé",
"tech": "Dessin",
"prix": 45.9,
"img": "1000051381.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 7,
"nom": "Kit créatif mosaïque",
"tech": "Créatif",
"prix": 50.4,
"img": "1000051382.jpg",
"vedette": true,
"court": "Un article de notre sélection créatif, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Créatif",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 8,
"nom": "Flacons de décoration",
"tech": "Accessoires",
"prix": 54.9,
"img": "1000051383.jpg",
"vedette": false,
"court": "Un article de notre sélection accessoires, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Accessoires",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 9,
"nom": "Pot de pinceaux de peinture",
"tech": "Pinceaux",
"prix": 59.4,
"img": "1000051384.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 10,
"nom": "Atelier de peinture",
"tech": "Inspiration",
"prix": 63.9,
"img": "1000051385.jpg",
"vedette": true,
"court": "Un article de notre sélection inspiration, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Inspiration",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 11,
"nom": "Cadre et œuvre décorative",
"tech": "Supports",
"prix": 68.4,
"img": "1000051386.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 12,
"nom": "Chevalet de peinture en bois",
"tech": "Supports",
"prix": 72.9,
"img": "1000051387.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 13,
"nom": "Coffret créatif multi-activités",
"tech": "Créatif",
"prix": 18.9,
"img": "1000051388.jpg",
"vedette": false,
"court": "Un article de notre sélection créatif, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Créatif",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 14,
"nom": "Grand coffret créatif",
"tech": "Créatif",
"prix": 23.4,
"img": "1000051389.jpg",
"vedette": false,
"court": "Un article de notre sélection créatif, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Créatif",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 15,
"nom": "Set de marqueurs double pointe",
"tech": "Dessin",
"prix": 27.9,
"img": "1000051390.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 16,
"nom": "Coffret de marqueurs artistiques",
"tech": "Dessin",
"prix": 32.4,
"img": "1000051391.jpg",
"vedette": true,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 17,
"nom": "Marqueur noir de précision",
"tech": "Dessin",
"prix": 36.9,
"img": "1000051392.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 18,
"nom": "Set de pinceaux fins",
"tech": "Pinceaux",
"prix": 41.4,
"img": "1000051393.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 19,
"nom": "Crayon ou feutre de dessin",
"tech": "Dessin",
"prix": 45.9,
"img": "1000051394.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 20,
"nom": "Coffret aquarelle complet",
"tech": "Aquarelle",
"prix": 50.4,
"img": "1000051396.jpg",
"vedette": false,
"court": "Un article de notre sélection aquarelle, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Aquarelle",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 21,
"nom": "Pastels en couches",
"tech": "Dessin",
"prix": 54.9,
"img": "1000051397.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 22,
"nom": "Coffret de pastels et couleurs",
"tech": "Dessin",
"prix": 59.4,
"img": "1000051398.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 23,
"nom": "Coffret de crayons multicolores",
"tech": "Dessin",
"prix": 63.9,
"img": "1000051399.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 24,
"nom": "Peinture acrylique métallisée",
"tech": "Peinture",
"prix": 68.4,
"img": "1000051400.jpg",
"vedette": false,
"court": "Un article de notre sélection peinture, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Peinture",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 25,
"nom": "Set de couteaux et spatules",
"tech": "Pinceaux",
"prix": 72.9,
"img": "1000051401.jpg",
"vedette": true,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 26,
"nom": "Palette de crayons de couleur",
"tech": "Dessin",
"prix": 18.9,
"img": "1000051402.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 27,
"nom": "Coffret aquarelle de voyage",
"tech": "Aquarelle",
"prix": 23.4,
"img": "1000051403.jpg",
"vedette": false,
"court": "Un article de notre sélection aquarelle, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Aquarelle",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 28,
"nom": "Kit aquarelle en extérieur",
"tech": "Aquarelle",
"prix": 27.9,
"img": "1000051404.jpg",
"vedette": false,
"court": "Un article de notre sélection aquarelle, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Aquarelle",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 29,
"nom": "Livre de coloriage illustré",
"tech": "Créatif",
"prix": 32.4,
"img": "1000051405.jpg",
"vedette": false,
"court": "Un article de notre sélection créatif, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Créatif",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 30,
"nom": "Carnet de coloriage artistique",
"tech": "Créatif",
"prix": 36.9,
"img": "1000051406.jpg",
"vedette": false,
"court": "Un article de notre sélection créatif, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Créatif",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 31,
"nom": "Palette de peinture et godets",
"tech": "Peinture",
"prix": 41.4,
"img": "1000051407.jpg",
"vedette": false,
"court": "Un article de notre sélection peinture, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Peinture",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 32,
"nom": "Pochoirs décoratifs",
"tech": "Accessoires",
"prix": 45.9,
"img": "1000051408.jpg",
"vedette": false,
"court": "Un article de notre sélection accessoires, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Accessoires",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 33,
"nom": "Peinture pour artiste",
"tech": "Peinture",
"prix": 50.4,
"img": "1000051409.jpg",
"vedette": false,
"court": "Un article de notre sélection peinture, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Peinture",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 34,
"nom": "Coffret de feutres colorés",
"tech": "Dessin",
"prix": 54.9,
"img": "1000051410.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 35,
"nom": "Set de marqueurs illustrés",
"tech": "Dessin",
"prix": 59.4,
"img": "1000051411.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 36,
"nom": "Exemples de supports à peindre",
"tech": "Supports",
"prix": 63.9,
"img": "1000051412.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 37,
"nom": "Chevalet de table et peinture",
"tech": "Supports",
"prix": 68.4,
"img": "1000051413.jpg",
"vedette": true,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 38,
"nom": "Chevalet avec toile",
"tech": "Supports",
"prix": 72.9,
"img": "1000051414.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 39,
"nom": "Carnet de croquis",
"tech": "Dessin",
"prix": 18.9,
"img": "1000051415.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 40,
"nom": "Collection de pinceaux en bois",
"tech": "Pinceaux",
"prix": 23.4,
"img": "1000051416.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 41,
"nom": "Tablette lumineuse de dessin",
"tech": "Accessoires",
"prix": 27.9,
"img": "1000051417.jpg",
"vedette": false,
"court": "Un article de notre sélection accessoires, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Accessoires",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 42,
"nom": "Support de présentation artistique",
"tech": "Supports",
"prix": 32.4,
"img": "1000051418.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 43,
"nom": "Coffret peinture compact",
"tech": "Créatif",
"prix": 36.9,
"img": "1000051419.jpg",
"vedette": false,
"court": "Un article de notre sélection créatif, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Créatif",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 44,
"nom": "Palette aquarelle multicolore",
"tech": "Aquarelle",
"prix": 41.4,
"img": "1000051420.jpg",
"vedette": false,
"court": "Un article de notre sélection aquarelle, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Aquarelle",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 45,
"nom": "Palette aquarelle grand format",
"tech": "Aquarelle",
"prix": 45.9,
"img": "1000051421.jpg",
"vedette": false,
"court": "Un article de notre sélection aquarelle, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Aquarelle",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 46,
"nom": "Spatules et couteaux à peindre",
"tech": "Pinceaux",
"prix": 50.4,
"img": "1000051422.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 47,
"nom": "Set de couteaux à peindre",
"tech": "Pinceaux",
"prix": 54.9,
"img": "1000051423.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 48,
"nom": "Rubans de masquage pour peinture",
"tech": "Accessoires",
"prix": 59.4,
"img": "1000051424.jpg",
"vedette": true,
"court": "Un article de notre sélection accessoires, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Accessoires",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 49,
"nom": "Marqueurs de peinture",
"tech": "Dessin",
"prix": 63.9,
"img": "1000051425.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 50,
"nom": "Peinture métallisée avec pinceau",
"tech": "Peinture",
"prix": 68.4,
"img": "1000051426.jpg",
"vedette": false,
"court": "Un article de notre sélection peinture, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Peinture",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 51,
"nom": "Pots de peinture métallisée",
"tech": "Peinture",
"prix": 72.9,
"img": "1000051427.jpg",
"vedette": false,
"court": "Un article de notre sélection peinture, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Peinture",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 52,
"nom": "Chevalet trépied réglable",
"tech": "Supports",
"prix": 18.9,
"img": "1000051428.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 53,
"nom": "Chevalet trépied portable",
"tech": "Supports",
"prix": 23.4,
"img": "1000051429.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 54,
"nom": "Pots de peinture décorative",
"tech": "Peinture",
"prix": 27.9,
"img": "1000051430.jpg",
"vedette": false,
"court": "Un article de notre sélection peinture, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Peinture",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 55,
"nom": "Coffret aquarelle et pinceau",
"tech": "Aquarelle",
"prix": 32.4,
"img": "1000051432.jpg",
"vedette": false,
"court": "Un article de notre sélection aquarelle, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Aquarelle",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 56,
"nom": "Tablier pour artiste",
"tech": "Accessoires",
"prix": 36.9,
"img": "1000051433.jpg",
"vedette": false,
"court": "Un article de notre sélection accessoires, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Accessoires",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 57,
"nom": "Gant de dessin pour tablette",
"tech": "Accessoires",
"prix": 41.4,
"img": "1000051434.jpg",
"vedette": false,
"court": "Un article de notre sélection accessoires, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Accessoires",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 58,
"nom": "Gant de dessin noir",
"tech": "Accessoires",
"prix": 45.9,
"img": "1000051435.jpg",
"vedette": false,
"court": "Un article de notre sélection accessoires, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Accessoires",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 59,
"nom": "Coffret de marqueurs grand format",
"tech": "Dessin",
"prix": 50.4,
"img": "1000051436.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 60,
"nom": "Coffret de 27 pinceaux",
"tech": "Pinceaux",
"prix": 54.9,
"img": "1000051437.jpg",
"vedette": true,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 61,
"nom": "Set de pinceaux avec étui",
"tech": "Pinceaux",
"prix": 59.4,
"img": "1000051438.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 62,
"nom": "Toile blanche sur châssis",
"tech": "Supports",
"prix": 63.9,
"img": "1000051439.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 63,
"nom": "Toile de peinture sur chevalet",
"tech": "Supports",
"prix": 68.4,
"img": "1000051440.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 64,
"nom": "Lot de feuilles pour peinture",
"tech": "Supports",
"prix": 72.9,
"img": "1000051441.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 65,
"nom": "Panneaux de toile à peindre",
"tech": "Supports",
"prix": 18.9,
"img": "1000051442.jpg",
"vedette": false,
"court": "Un article de notre sélection supports, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Supports",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 66,
"nom": "Collection de pinceaux fins",
"tech": "Pinceaux",
"prix": 23.4,
"img": "1000051443.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 67,
"nom": "Pinceau rond de précision",
"tech": "Pinceaux",
"prix": 27.9,
"img": "1000051444.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 68,
"nom": "Set de pinceaux de peinture",
"tech": "Pinceaux",
"prix": 32.4,
"img": "1000051445.jpg",
"vedette": false,
"court": "Un article de notre sélection pinceaux, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Pinceaux",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 69,
"nom": "Coffret de crayons graphite et couleur",
"tech": "Dessin",
"prix": 36.9,
"img": "1000051446.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 70,
"nom": "Coffret de marqueurs acryliques",
"tech": "Dessin",
"prix": 41.4,
"img": "1000051447.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
},
{
"id": 71,
"nom": "Grand coffret de crayons et marqueurs",
"tech": "Dessin",
"prix": 45.9,
"img": "1000051448.jpg",
"vedette": false,
"court": "Un article de notre sélection dessin, présenté avec sa photo originale.",
"desc": "Découvrez cet article de la collection ArtShop. La photo affichée correspond exactement au produit sélectionné. Consultez les autres articles de la même catégorie depuis le catalogue.",
"specs": [
"Photo originale fournie",
"Catégorie : Dessin",
"Disponible dans le catalogue ArtShop"
]
}
];

var frais = {standard:8, express:15, retrait:0};
var seuil = 200;
var panier = [];

/* 2) Fonctions générales */
function element(id) {
    return document.getElementById(id);
}

function prixTexte(nombre) {
    return nombre.toFixed(2).replace(".", ",") + " DT";
}

function echapper(texte) {
    return String(texte).replace(/[&<>"']/g, function(caractere) {
        var caracteres = {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};
        return caracteres[caractere];
    });
}

function chercherProduit(id) {
    var i;
    for (i = 0; i < produits.length; i++) {
        if (produits[i].id == id) {
            return produits[i];
        }
    }
    return null;
}

function lireParametre(nom) {
    var texte = window.location.search;
    var morceaux = texte.substring(1).split("&");
    var i, paire;
    for (i = 0; i < morceaux.length; i++) {
        paire = morceaux[i].split("=");
        if (paire[0] == nom) {
            return decodeURIComponent(paire[1] || "");
        }
    }
    return "";
}

/* 3) Sauvegarder le panier */
function chargerPanier() {
    var contenu = localStorage.getItem("artshop-panier");
    if (contenu != null) {
        try {
            panier = JSON.parse(contenu);
        } catch (erreur) {
            panier = [];
        }
    }
}

function sauvegarderPanier() {
    localStorage.setItem("artshop-panier", JSON.stringify(panier));
    afficherBadge();
}

function afficherBadge() {
    var badges = document.querySelectorAll(".badge");
    var total = 0;
    var i;
    for (i = 0; i < panier.length; i++) {
        total = total + panier[i].q;
    }
    for (i = 0; i < badges.length; i++) {
        badges[i].textContent = total;
    }
}

function afficherMessage(message) {
    var zone = element("toast");
    if (zone) {
        zone.textContent = message;
        zone.classList.add("on");
        window.setTimeout(function() {
            zone.classList.remove("on");
        }, 2000);
    }
}

function ajouterPanier(id, quantite) {
    var i, trouve = false;
    if (quantite == null) {
        quantite = 1;
    }
    for (i = 0; i < panier.length; i++) {
        if (panier[i].id == id) {
            panier[i].q = Math.min(99, panier[i].q + quantite);
            trouve = true;
        }
    }
    if (trouve == false) {
        panier.push({id:id, q:quantite});
    }
    sauvegarderPanier();
    afficherMessage("Produit ajouté au panier");
}

function calculerSousTotal() {
    var total = 0;
    var i, p;
    for (i = 0; i < panier.length; i++) {
        p = chercherProduit(panier[i].id);
        if (p != null) {
            total = total + p.prix * panier[i].q;
        }
    }
    return total;
}

function calculerFrais(mode) {
    if (mode == "standard" && calculerSousTotal() >= seuil) {
        return 0;
    }
    return frais[mode];
}

/* 4) Afficher une carte produit */
function creerCarte(p) {
    var html = '<article class="carte">';
    html += '<a href="produit.html?id=' + p.id + '">';
    html += '<span class="vis"><img src="images/' + p.img + '" alt="' + echapper(p.nom) + '" loading="lazy"></span></a>';
    html += '<div class="corps"><span class="tag">' + p.tech + '</span>';
    html += '<h3><a href="produit.html?id=' + p.id + '">' + echapper(p.nom) + '</a></h3>';
    html += '<p>' + echapper(p.court) + '</p><p class="prix">' + prixTexte(p.prix) + '</p>';
    html += '<button class="btn" type="button" data-add="' + p.id + '">Ajouter au panier</button></div></article>';
    return html;
}

/* 5) Les boutons communs du site */
function activerBoutonsCommuns() {
    var boutons = document.querySelectorAll("[data-add]");
    var i;
    for (i = 0; i < boutons.length; i++) {
        boutons[i].onclick = function() {
            ajouterPanier(Number(this.getAttribute("data-add")), 1);
        };
    }

    var burger = document.querySelector(".burger");
    if (burger) {
        burger.onclick = function() {
            var menu = element("menu");
            menu.classList.toggle("ouvert");
            if (menu.classList.contains("ouvert")) {
                burger.setAttribute("aria-expanded", "true");
            } else {
                burger.setAttribute("aria-expanded", "false");
            }
        };
    }
}

/* 6) Page accueil */
function afficherAccueil() {
    var zone = element("vedette");
    var html = "";
    var compteur = 0;
    var i;
    for (i = 0; i < produits.length; i++) {
        if (produits[i].vedette == true && compteur < 6) {
            html += creerCarte(produits[i]);
            compteur++;
        }
    }
    zone.innerHTML = html;
    activerBoutonsCommuns();
}

/* 7) Page catalogue : recherche, filtre et tri */
function afficherCatalogue() {
    var recherche = element("q");
    var technique = element("tech");
    var tri = element("tri");
    var parametre = lireParametre("tech");
    var i;

    for (i = 0; i < technique.options.length; i++) {
        if (technique.options[i].value == parametre) {
            technique.selectedIndex = i;
        }
    }

    function afficherResultats() {
        var html = "";
        var nombre = 0;
        var mot = recherche.value.toLowerCase();
        var liste = [];
        var i, texte, temporaire, j;

        for (i = 0; i < produits.length; i++) {
            texte = (produits[i].nom + " " + produits[i].court + " " + produits[i].tech).toLowerCase();
            if ((technique.value == "" || produits[i].tech == technique.value) && texte.indexOf(mot) != -1) {
                liste.push(produits[i]);
            }
        }

        if (tri.value == "asc" || tri.value == "desc") {
            for (i = 0; i < liste.length; i++) {
                for (j = i + 1; j < liste.length; j++) {
                    if ((tri.value == "asc" && liste[i].prix > liste[j].prix) ||
                        (tri.value == "desc" && liste[i].prix < liste[j].prix)) {
                        temporaire = liste[i];
                        liste[i] = liste[j];
                        liste[j] = temporaire;
                    }
                }
            }
        }

        for (i = 0; i < liste.length; i++) {
            html += creerCarte(liste[i]);
            nombre++;
        }

        if (nombre == 0) {
            html = '<p class="vide">Aucun produit ne correspond à votre recherche.</p>';
        }
        element("grille").innerHTML = html;
        element("compte").textContent = nombre + " produit" + (nombre > 1 ? "s" : "") + " affiché" + (nombre > 1 ? "s" : "");
        activerBoutonsCommuns();
    }

    recherche.onkeyup = afficherResultats;
    technique.onchange = afficherResultats;
    tri.onchange = afficherResultats;
    afficherResultats();
}

/* 8) Page détail produit */
function afficherProduit() {
    var id = lireParametre("id");
    var p = chercherProduit(id);
    var html = "";
    var i;

    if (p == null) {
        element("fiche").innerHTML = '<p class="vide">Produit introuvable. <a href="produits.html">Voir le catalogue</a></p>';
        return;
    }

    document.title = p.nom + " — ArtShop";
    html += '<article class="fiche"><div class="gal">';
    html += '<img id="grand" src="images/' + p.img + '" alt="' + echapper(p.nom) + '"></div><div class="detail-info"><span class="tag">' + p.tech + '</span><h1>' + echapper(p.nom) + '</h1>';
    html += '<p class="prix">' + prixTexte(p.prix) + '</p><p>' + echapper(p.desc) + '</p>';
    html += '<h2 style="font-size:1.1rem">Caractéristiques</h2><ul class="specs">';
    for (i = 0; i < p.specs.length; i++) {
        html += '<li>' + echapper(p.specs[i]) + '</li>';
    }
    html += '</ul><div class="qte"><label for="qte">Quantité</label>';
    html += '<button type="button" id="moins" aria-label="Diminuer">−</button>';
    html += '<input id="qte" type="number" min="1" max="99" value="1">';
    html += '<button type="button" id="plus" aria-label="Augmenter">+</button></div>';
    html += '<button class="btn" id="ajout" type="button">Ajouter au panier</button></div></article>';

    element("fiche").innerHTML = html;

    element("moins").onclick = function() {
        var quantite = Number(element("qte").value);
        if (quantite > 1) {
            element("qte").value = quantite - 1;
        }
    };
    element("plus").onclick = function() {
        var quantite = Number(element("qte").value);
        if (quantite < 99) {
            element("qte").value = quantite + 1;
        }
    };
    element("ajout").onclick = function() {
        var quantite = Number(element("qte").value);
        if (quantite < 1 || isNaN(quantite)) {
            quantite = 1;
        }
        if (quantite > 99) {
            quantite = 99;
        }
        ajouterPanier(p.id, quantite);
    };
}

/* 9) Page panier */
function afficherPanier() {
    var zone = element("panier");

    function dessinerPanier() {
        var html = "";
        var sousTotal = calculerSousTotal();
        var livraison = sousTotal >= seuil ? 0 : frais.standard;
        var i, ligne, p;

        if (panier.length == 0) {
            zone.innerHTML = '<p class="vide">Votre panier est vide.</p><p style="text-align:center"><a class="btn" href="produits.html">Voir le catalogue</a></p>';
            afficherBadge();
            return;
        }

        for (i = 0; i < panier.length; i++) {
            ligne = panier[i];
            p = chercherProduit(ligne.id);
            if (p != null) {
                html += '<article class="ligne" data-id="' + p.id + '">';
                html += '<img src="images/' + p.img + '" alt="" width="90" height="90">';
                html += '<h3><a href="produit.html?id=' + p.id + '">' + echapper(p.nom) + '</a></h3>';
                html += '<span>' + prixTexte(p.prix) + '</span><div class="qte">';
                html += '<button type="button" data-d="-1" aria-label="Diminuer">−</button>';
                html += '<input type="number" min="1" max="99" value="' + ligne.q + '">';
                html += '<button type="button" data-d="1" aria-label="Augmenter">+</button></div>';
                html += '<strong>' + prixTexte(p.prix * ligne.q) + '</strong>';
                html += '<button class="sup" type="button" data-sup="1">Supprimer</button></article>';
            }
        }

        html += '<div class="totaux"><div><span>Sous-total</span><span>' + prixTexte(sousTotal) + '</span></div>';
        html += '<div><span>Livraison standard</span><span>' + (livraison == 0 ? "Offerte" : prixTexte(livraison)) + '</span></div>';
        html += '<div class="tot"><span>Total</span><span>' + prixTexte(sousTotal + livraison) + '</span></div>';
        html += '<p style="color:var(--mut);font-size:.85rem;margin:.4rem 0 1rem">Le mode de livraison définitif se choisit à l’étape suivante.</p>';
        html += '<a class="btn" href="commande.html">Passer la commande</a></div>';
        zone.innerHTML = html;
        afficherBadge();

        var lignes = zone.querySelectorAll(".ligne");
        for (i = 0; i < lignes.length; i++) {
            activerLignePanier(lignes[i]);
        }
    }

    function activerLignePanier(ligneElement) {
        var boutons = ligneElement.querySelectorAll("button");
        var i;
        for (i = 0; i < boutons.length; i++) {
            boutons[i].onclick = function() {
                var parent = this.parentElement;
                var id = Number(parent.getAttribute("data-id"));
                var action = this.getAttribute("data-sup");
                var variation = this.getAttribute("data-d");
                modifierLigne(id, action, variation, parent);
            };
        }
        var champ = ligneElement.querySelector("input");
        champ.onchange = function() {
            var id = Number(ligneElement.getAttribute("data-id"));
            var quantite = Number(this.value);
            modifierQuantite(id, quantite);
        };
    }

    function modifierLigne(id, supprimer, variation, ligneElement) {
        var i;
        for (i = 0; i < panier.length; i++) {
            if (panier[i].id == id) {
                if (supprimer == "1") {
                    panier.splice(i, 1);
                } else {
                    panier[i].q = panier[i].q + Number(variation);
                    if (panier[i].q < 1) {
                        panier[i].q = 1;
                    }
                    if (panier[i].q > 99) {
                        panier[i].q = 99;
                    }
                }
                break;
            }
        }
        sauvegarderPanier();
        dessinerPanier();
    }

    function modifierQuantite(id, quantite) {
        var i;
        if (quantite < 1 || isNaN(quantite)) {
            quantite = 1;
        }
        if (quantite > 99) {
            quantite = 99;
        }
        for (i = 0; i < panier.length; i++) {
            if (panier[i].id == id) {
                panier[i].q = quantite;
            }
        }
        sauvegarderPanier();
        dessinerPanier();
    }

    dessinerPanier();
}

/* 10) Page commande */
function afficherCommande() {
    var formulaire = element("form");
    if (panier.length == 0) {
        element("cmd").innerHTML = '<p class="vide">Votre panier est vide. <a href="produits.html">Voir le catalogue</a></p>';
        return;
    }

    function modeLivraison() {
        var radios = formulaire.elements["livraison"];
        var i;
        for (i = 0; i < radios.length; i++) {
            if (radios[i].checked) {
                return radios[i].value;
            }
        }
        return "standard";
    }

    function modePaiement() {
        var radios = formulaire.elements["paiement"];
        var i;
        for (i = 0; i < radios.length; i++) {
            if (radios[i].checked) {
                return radios[i].value;
            }
        }
        return "carte";
    }

    function afficherRecapitulatif() {
        var html = "";
        var sousTotal = calculerSousTotal();
        var livraison = calculerFrais(modeLivraison());
        var i, p;
        for (i = 0; i < panier.length; i++) {
            p = chercherProduit(panier[i].id);
            html += '<div style="display:flex;justify-content:space-between;gap:1rem"><span>' + panier[i].q + ' × ' + echapper(p.nom) + '</span><span>' + prixTexte(p.prix * panier[i].q) + '</span></div>';
        }
        html += '<div class="totaux" style="border:0;padding:.8rem 0 0"><div><span>Sous-total</span><span>' + prixTexte(sousTotal) + '</span></div>';
        html += '<div><span>Livraison</span><span>' + (livraison == 0 ? "Offerte" : prixTexte(livraison)) + '</span></div>';
        html += '<div class="tot"><span>Total</span><span>' + prixTexte(sousTotal + livraison) + '</span></div></div>';
        element("recap").innerHTML = html;
    }

    function verifierChamp(id) {
        var champ = element(id);
        var valeur = champ.value;
        var message = "";
        var valide = true;

        if (id == "prenom" || id == "nom") {
            if (valeur.trim().length < 2) {
                message = "Veuillez saisir au moins 2 caractères.";
                valide = false;
            }
        } else if (id == "email") {
            if (valeur.indexOf("@") == -1 || valeur.indexOf(".") == -1) {
                message = "Adresse e-mail invalide.";
                valide = false;
            }
        } else if (id == "tel") {
            if (valeur.replace(/[^\d]/g, "").length < 8) {
                message = "Numéro de téléphone invalide.";
                valide = false;
            }
        } else if (id == "adresse") {
            if (valeur.trim().length < 10) {
                message = "Veuillez saisir une adresse complète.";
                valide = false;
            }
        } else if (id == "numcarte") {
            if (valeur.replace(/\s/g, "").length != 16 || isNaN(Number(valeur.replace(/\s/g, "")))) {
                message = "Le numéro de carte doit contenir 16 chiffres.";
                valide = false;
            }
        } else if (id == "exp") {
            if (!/^(0[1-9]|1[0-2])\/(\d{2})$/.test(valeur)) {
                message = "Format attendu : MM/AA.";
                valide = false;
            }
        } else if (id == "cvc") {
            if (!/^\d{3}$/.test(valeur)) {
                message = "Le code CVC comporte 3 chiffres.";
                valide = false;
            }
        }

        if (valide) {
            champ.classList.remove("invalide");
        } else {
            champ.classList.add("invalide");
        }
        champ.setAttribute("aria-invalid", !valide);
        champ.parentElement.querySelector(".err").textContent = message;
        return valide;
    }

    var ids = ["prenom","nom","email","tel","adresse"];
    var champsCarte = ["numcarte","exp","cvc"];
    var i;

    for (i = 0; i < ids.length; i++) {
        element(ids[i]).onblur = function() {
            verifierChamp(this.id);
        };
    }
    for (i = 0; i < champsCarte.length; i++) {
        element(champsCarte[i]).onblur = function() {
            if (modePaiement() == "carte") {
                verifierChamp(this.id);
            }
        };
    }

    formulaire.onchange = function(evenement) {
        if (evenement.target.name == "paiement") {
            if (modePaiement() == "carte") {
                element("carte").hidden = false;
            } else {
                element("carte").hidden = true;
            }
        }
        if (evenement.target.name == "livraison") {
            afficherRecapitulatif();
        }
    };

    formulaire.onsubmit = function(evenement) {
        evenement.preventDefault();
        var listeChamps = ids.slice();
        var valide = true;
        var j;
        if (modePaiement() == "carte") {
            for (j = 0; j < champsCarte.length; j++) {
                listeChamps.push(champsCarte[j]);
            }
        }
        for (j = 0; j < listeChamps.length; j++) {
            if (verifierChamp(listeChamps[j]) == false) {
                valide = false;
            }
        }
        if (valide == false) {
            for (j = 0; j < listeChamps.length; j++) {
                if (element(listeChamps[j]).classList.contains("invalide")) {
                    element(listeChamps[j]).focus();
                    break;
                }
            }
            return false;
        }

        var sousTotal = calculerSousTotal();
        var livraison = calculerFrais(modeLivraison());
        var numero = "AS-" + new Date().getTime().toString().slice(-7);
        var nomsLivraison = {standard:"Standard",express:"Express",retrait:"Retrait en boutique"};
        var html = '<section class="ok" style="grid-column:1/-1" tabindex="-1" id="merci">';
        html += '<h2>Merci ' + echapper(element("prenom").value.trim()) + ' !</h2>';
        html += '<p>Votre commande <strong>' + numero + '</strong> d’un montant de <strong>' + prixTexte(sousTotal + livraison) + '</strong> est enregistrée (paiement fictif).</p>';
        html += '<p>Livraison : ' + nomsLivraison[modeLivraison()] + '. Un e-mail de confirmation serait envoyé à ' + echapper(element("email").value.trim()) + '.</p>';
        html += '<a class="btn" href="index.html">Retour à l’accueil</a></section>';
        element("cmd").innerHTML = html;
        panier = [];
        sauvegarderPanier();
        element("merci").focus();
        return false;
    };

    afficherRecapitulatif();
}

/* 11) Lancement du programme */
chargerPanier();
afficherBadge();
activerBoutonsCommuns();

var page = document.body.getAttribute("data-page");
if (page == "accueil") {
    afficherAccueil();
} else if (page == "catalogue") {
    afficherCatalogue();
} else if (page == "produit") {
    afficherProduit();
} else if (page == "panier") {
    afficherPanier();
} else if (page == "commande") {
    afficherCommande();
}
