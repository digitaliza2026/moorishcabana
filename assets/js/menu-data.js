/* ============================================================================
   MOORISH CABANA — MENU DATA
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO CHANGE THE MENU.

   Every dish lives here once, with its name and description in four languages.
   Prices are written ONCE and shared by all languages (they never change per
   language — only the words do).

   HOW TO EDIT A PRICE
     Find the dish, change the "price" value. Done. It updates in all 4 languages.

   HOW TO ADD A DISH
     Copy an existing { ... } block, paste it inside the same section's "items"
     list, and change the id, price, name and desc.
     - "id" must be unique across the whole file (lowercase, dashes, no spaces).

   HOW TO REMOVE A DISH
     Delete its whole { ... } block, including the comma at the end.

   TAGS (optional, shown as small badges)
     "veg"   = vegetarian
     "vegan" = vegan
     "gf"    = gluten-free option available

   PRICES
     Written as text so you can use ranges exactly like the printed menu:
       "80"          a single price
       "80 / 95"     two options (e.g. veggie / chicken)
       "+30"         a supplement
     The currency label (MAD / DH) is set in ui-strings.js, not here.
   ========================================================================== */

const MENU_DATA = {

  /* Optional short note printed under a section heading. Leave "" for none. */
  sections: [

    /* ---------------------------------------------------------------- */
    {
      id: "wraps",
      name: {
        en: "Wraps, Shawarma & Burgers",
        fr: "Wraps, Shawarma & Burgers",
        es: "Wraps, Shawarma y Hamburguesas",
        it: "Wrap, Shawarma e Hamburger"
      },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "chicken-wrap", price: "80", tags: [],
          name: { en: "Chicken Wrap", fr: "Wrap au poulet", es: "Wrap de pollo", it: "Wrap di pollo" },
          desc: {
            en: "Large tortilla filled with chicken, onion, tomato, lettuce, Algerian sauce, biggy sauce, cheddar, fries.",
            fr: "Grande tortilla garnie de poulet, oignon, tomate, laitue, sauce algérienne, sauce biggy, cheddar, frites.",
            es: "Tortilla grande rellena de pollo, cebolla, tomate, lechuga, salsa argelina, salsa biggy, cheddar y patatas fritas.",
            it: "Tortilla grande farcita con pollo, cipolla, pomodoro, lattuga, salsa algerina, salsa biggy, cheddar, patatine fritte."
          }
        },
        {
          id: "falafel-wrap", price: "75", tags: ["veg"],
          name: { en: "Falafel Wrap", fr: "Wrap au falafel", es: "Wrap de falafel", it: "Wrap di falafel" },
          desc: {
            en: "Falafel, tomato, onion, lettuce, Algerian sauce, biggy sauce, cheddar cheese, fries.",
            fr: "Falafel, tomate, oignon, laitue, sauce algérienne, sauce biggy, cheddar, frites.",
            es: "Falafel, tomate, cebolla, lechuga, salsa argelina, salsa biggy, queso cheddar y patatas fritas.",
            it: "Falafel, pomodoro, cipolla, lattuga, salsa algerina, salsa biggy, cheddar, patatine fritte."
          }
        },
        {
          id: "veggie-wrap", price: "70", tags: ["veg"],
          name: { en: "Veggie Wrap", fr: "Wrap végétarien", es: "Wrap vegetariano", it: "Wrap vegetariano" },
          desc: {
            en: "Large tortilla filled with fried vegetables, Algerian sauce, biggy sauce, cheddar cheese, fries.",
            fr: "Grande tortilla garnie de légumes poêlés, sauce algérienne, sauce biggy, cheddar, frites.",
            es: "Tortilla grande rellena de verduras salteadas, salsa argelina, salsa biggy, queso cheddar y patatas fritas.",
            it: "Tortilla grande farcita con verdure saltate, salsa algerina, salsa biggy, cheddar, patatine fritte."
          }
        },
        {
          id: "beef-wrap", price: "95", tags: [],
          name: { en: "Beef Wrap", fr: "Wrap au bœuf", es: "Wrap de ternera", it: "Wrap di manzo" },
          desc: {
            en: "Large tortilla filled with minced beef, fries.",
            fr: "Grande tortilla garnie de bœuf haché, frites.",
            es: "Tortilla grande rellena de carne picada de ternera y patatas fritas.",
            it: "Tortilla grande farcita con manzo macinato, patatine fritte."
          }
        },
        {
          id: "chicken-burger", price: "80", tags: [],
          name: { en: "Chicken Burger", fr: "Burger au poulet", es: "Hamburguesa de pollo", it: "Hamburger di pollo" },
          desc: {
            en: "Marinated chicken breast with lettuce, tomato, onion, biggy sauce, cheddar cheese, served with fries.",
            fr: "Blanc de poulet mariné, laitue, tomate, oignon, sauce biggy, cheddar, servi avec des frites.",
            es: "Pechuga de pollo marinada con lechuga, tomate, cebolla, salsa biggy y queso cheddar, servida con patatas fritas.",
            it: "Petto di pollo marinato con lattuga, pomodoro, cipolla, salsa biggy, cheddar, servito con patatine fritte."
          }
        },
        {
          id: "camel-burger", price: "100", tags: [],
          name: { en: "Camel Burger", fr: "Burger au chameau", es: "Hamburguesa de camello", it: "Hamburger di cammello" },
          desc: {
            en: "Minced camel meat with lettuce, tomato, onion, biggy sauce, cheddar cheese, served with fries.",
            fr: "Viande de chameau hachée, laitue, tomate, oignon, sauce biggy, cheddar, servie avec des frites.",
            es: "Carne picada de camello con lechuga, tomate, cebolla, salsa biggy y queso cheddar, servida con patatas fritas.",
            it: "Carne di cammello macinata con lattuga, pomodoro, cipolla, salsa biggy, cheddar, servita con patatine fritte."
          }
        },
        {
          id: "beef-burger", price: "95", tags: [],
          name: { en: "Beef Burger", fr: "Burger au bœuf", es: "Hamburguesa de ternera", it: "Hamburger di manzo" },
          desc: {
            en: "Minced beef with lettuce, tomato, onion, biggy sauce, cheddar cheese, served with fries.",
            fr: "Bœuf haché, laitue, tomate, oignon, sauce biggy, cheddar, servi avec des frites.",
            es: "Carne picada de ternera con lechuga, tomate, cebolla, salsa biggy y queso cheddar, servida con patatas fritas.",
            it: "Manzo macinato con lattuga, pomodoro, cipolla, salsa biggy, cheddar, servito con patatine fritte."
          }
        },
        {
          id: "chicken-shawarma", price: "85", tags: [],
          name: { en: "Chicken Shawarma", fr: "Shawarma au poulet", es: "Shawarma de pollo", it: "Shawarma di pollo" },
          desc: {
            en: "Marinated chicken, shawarma sauce, lettuce, tomato, onion, pickles, fries.",
            fr: "Poulet mariné, sauce shawarma, laitue, tomate, oignon, cornichons, frites.",
            es: "Pollo marinado, salsa shawarma, lechuga, tomate, cebolla, encurtidos y patatas fritas.",
            it: "Pollo marinato, salsa shawarma, lattuga, pomodoro, cipolla, sottaceti, patatine fritte."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "moroccan",
      name: {
        en: "Moroccan Specialities",
        fr: "Spécialités marocaines",
        es: "Especialidades marroquíes",
        it: "Specialità marocchine"
      },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "berber-tajine", price: "55", tags: ["veg"],
          name: { en: "Berber Tajine", fr: "Tajine berbère", es: "Tajín bereber", it: "Tajine berbero" },
          desc: {
            en: "Two eggs and home-made tomato sauce cooked in a Moroccan clay pot, served with bread.",
            fr: "Deux œufs et sauce tomate maison cuits dans un plat à tajine, servis avec du pain.",
            es: "Dos huevos y salsa de tomate casera cocinados en cazuela de barro marroquí, servidos con pan.",
            it: "Due uova e salsa di pomodoro fatta in casa cotte nella tajine di terracotta, servite con pane."
          }
        },
        {
          id: "veggie-tajine", price: "75", tags: ["vegan", "veg"],
          name: { en: "Veggie Tajine", fr: "Tajine de légumes", es: "Tajín de verduras", it: "Tajine di verdure" },
          desc: {
            en: "Seasonal vegetables slow-cooked in a Moroccan clay pot, served with bread.",
            fr: "Légumes de saison mijotés dans un plat à tajine, servis avec du pain.",
            es: "Verduras de temporada cocinadas lentamente en cazuela de barro marroquí, servidas con pan.",
            it: "Verdure di stagione cotte lentamente nella tajine di terracotta, servite con pane."
          }
        },
        {
          id: "beef-tajine", price: "100", tags: [],
          name: { en: "Beef Tajine", fr: "Tajine de bœuf", es: "Tajín de ternera", it: "Tajine di manzo" },
          desc: {
            en: "Beef cooked with caramelised onion, prunes and walnuts, served with bread.",
            fr: "Bœuf mijoté aux oignons caramélisés, pruneaux et noix, servi avec du pain.",
            es: "Ternera cocinada con cebolla caramelizada, ciruelas pasas y nueces, servida con pan.",
            it: "Manzo cotto con cipolla caramellata, prugne secche e noci, servito con pane."
          }
        },
        {
          id: "chicken-tajine", price: "90", tags: [],
          name: { en: "Chicken Tajine", fr: "Tajine de poulet", es: "Tajín de pollo", it: "Tajine di pollo" },
          desc: {
            en: "Chicken cooked with caramelised onion, served with fries, olives and bread.",
            fr: "Poulet mijoté aux oignons caramélisés, servi avec frites, olives et pain.",
            es: "Pollo cocinado con cebolla caramelizada, servido con patatas fritas, aceitunas y pan.",
            it: "Pollo cotto con cipolla caramellata, servito con patatine fritte, olive e pane."
          }
        },
        {
          id: "kufta-tajine", price: "90", tags: [],
          name: { en: "Kufta Tajine", fr: "Tajine kefta", es: "Tajín de kefta", it: "Tajine di kefta" },
          desc: {
            en: "Beef meatballs in home-made tomato sauce cooked in a Moroccan clay pot, served with bread.",
            fr: "Boulettes de bœuf à la sauce tomate maison cuites dans un plat à tajine, servies avec du pain.",
            es: "Albóndigas de ternera en salsa de tomate casera cocinadas en cazuela de barro, servidas con pan.",
            it: "Polpette di manzo in salsa di pomodoro fatta in casa cotte nella tajine, servite con pane."
          }
        },
        {
          id: "bastilla", price: "80 / 95", tags: ["veg"],
          name: {
            en: "Bastilla — Veggie / Chicken",
            fr: "Pastilla — végétarienne / poulet",
            es: "Pastela — verduras / pollo",
            it: "Bastilla — vegetariana / pollo"
          },
          desc: {
            en: "Moroccan filo pie filled with vegetables, or with chicken and almonds.",
            fr: "Tourte marocaine en feuille de brick, garnie de légumes ou de poulet et amandes.",
            es: "Empanada marroquí de pasta filo rellena de verduras, o de pollo y almendras.",
            it: "Torta marocchina di pasta fillo ripiena di verdure, oppure di pollo e mandorle."
          }
        },
        {
          id: "couscous", price: "80 / 95 / 110", tags: ["veg"],
          name: {
            en: "Couscous — Veggie / Chicken / Beef",
            fr: "Couscous — végétarien / poulet / bœuf",
            es: "Cuscús — verduras / pollo / ternera",
            it: "Couscous — vegetariano / pollo / manzo"
          },
          desc: {
            en: "Seasonal vegetables and caramelised onion over hand-rolled couscous.",
            fr: "Légumes de saison et oignons caramélisés sur un couscous roulé à la main.",
            es: "Verduras de temporada y cebolla caramelizada sobre cuscús hecho a mano.",
            it: "Verdure di stagione e cipolla caramellata su couscous lavorato a mano."
          }
        },
        {
          id: "gf-bread", price: "+30", tags: ["gf"],
          name: { en: "Gluten-free bread", fr: "Pain sans gluten", es: "Pan sin gluten", it: "Pane senza glutine" },
          desc: {
            en: "Swap any bread for our gluten-free loaf.",
            fr: "Remplacez le pain par notre pain sans gluten.",
            es: "Cambia cualquier pan por nuestro pan sin gluten.",
            it: "Sostituisci il pane con la nostra versione senza glutine."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "most-loved",
      name: {
        en: "Most Loved",
        fr: "Les plus appréciés",
        es: "Los más pedidos",
        it: "I più amati"
      },
      note: {
        en: "What the rooftop orders most.",
        fr: "Ce que la terrasse commande le plus.",
        es: "Lo que más se pide en la azotea.",
        it: "I piatti più richiesti in terrazza."
      },
      items: [
        {
          id: "emince-poulet", price: "95", tags: [],
          name: { en: "Émincé de Poulet", fr: "Émincé de poulet", es: "Pollo en salsa cremosa", it: "Straccetti di pollo" },
          desc: {
            en: "Chopped chicken in a creamy white sauce with mushrooms, served with sautéed vegetables and rice.",
            fr: "Poulet émincé à la crème et aux champignons, servi avec légumes sautés et riz.",
            es: "Pollo troceado en salsa blanca cremosa con champiñones, servido con verduras salteadas y arroz.",
            it: "Pollo a straccetti in salsa bianca cremosa con funghi, servito con verdure saltate e riso."
          }
        },
        {
          id: "chicken-brochette", price: "90", tags: [],
          name: { en: "Chicken Brochette", fr: "Brochette de poulet", es: "Brocheta de pollo", it: "Spiedino di pollo" },
          desc: {
            en: "Chicken skewers served with fries and sautéed vegetables.",
            fr: "Brochettes de poulet servies avec frites et légumes sautés.",
            es: "Brochetas de pollo servidas con patatas fritas y verduras salteadas.",
            it: "Spiedini di pollo serviti con patatine fritte e verdure saltate."
          }
        },
        {
          id: "gambas", price: "100", tags: [],
          name: { en: "Gambas", fr: "Gambas", es: "Gambas", it: "Gamberi" },
          desc: {
            en: "Shrimp cooked in garlic and hand-made tomato sauce, served with bread.",
            fr: "Crevettes à l'ail et sauce tomate maison, servies avec du pain.",
            es: "Gambas al ajillo con salsa de tomate casera, servidas con pan.",
            it: "Gamberi all'aglio con salsa di pomodoro fatta in casa, serviti con pane."
          }
        },
        {
          id: "falafel-platter", price: "80", tags: ["veg"],
          name: { en: "Falafel Platter", fr: "Assiette de falafels", es: "Plato de falafel", it: "Piatto di falafel" },
          desc: {
            en: "Six falafel with avocado, salad, olive oil and vinegar dressing, served with bread.",
            fr: "Six falafels avec avocat, salade, huile d'olive et vinaigrette, servis avec du pain.",
            es: "Seis falafel con aguacate, ensalada, aceite de oliva y vinagreta, servidos con pan.",
            it: "Sei falafel con avocado, insalata, olio d'oliva e aceto, serviti con pane."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "soups",
      name: { en: "Soups", fr: "Soupes", es: "Sopas", it: "Zuppe" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "harira", price: "55", tags: [],
          name: { en: "Harira", fr: "Harira", es: "Harira", it: "Harira" },
          desc: {
            en: "Local tomato, chickpea and chopped beef soup, served with lemon, dates, sweet pastries and bread.",
            fr: "Soupe de tomates locales, pois chiches et bœuf, servie avec citron, dattes, pâtisseries et pain.",
            es: "Sopa de tomate local, garbanzos y ternera picada, servida con limón, dátiles, dulces y pan.",
            it: "Zuppa di pomodoro locale, ceci e manzo tritato, servita con limone, datteri, dolcetti e pane."
          }
        },
        {
          id: "pumpkin-soup", price: "45", tags: ["veg"],
          name: { en: "Pumpkin Soup", fr: "Velouté de potiron", es: "Crema de calabaza", it: "Vellutata di zucca" },
          desc: {
            en: "Pumpkin, garlic, lemon juice, olive oil, white sauce and nuts, served with bread.",
            fr: "Potiron, ail, jus de citron, huile d'olive, sauce blanche et fruits secs, servi avec du pain.",
            es: "Calabaza, ajo, zumo de limón, aceite de oliva, salsa blanca y frutos secos, servida con pan.",
            it: "Zucca, aglio, succo di limone, olio d'oliva, salsa bianca e frutta secca, servita con pane."
          }
        },
        {
          id: "veggie-soup", price: "45", tags: ["vegan", "veg"],
          name: { en: "Veggie Soup", fr: "Soupe de légumes", es: "Sopa de verduras", it: "Zuppa di verdure" },
          desc: {
            en: "Seasonal vegetables cooked down slowly, served with bread.",
            fr: "Légumes de saison mijotés, servis avec du pain.",
            es: "Verduras de temporada cocinadas a fuego lento, servidas con pan.",
            it: "Verdure di stagione cotte lentamente, servite con pane."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "salads",
      name: { en: "Salads", fr: "Salades", es: "Ensaladas", it: "Insalate" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "caesar-salad", price: "85", tags: [],
          name: { en: "Caesar Salad", fr: "Salade César", es: "Ensalada César", it: "Insalata Caesar" },
          desc: {
            en: "Chicken, lettuce, cherry tomato, parmesan and toasted bread.",
            fr: "Poulet, laitue, tomates cerises, parmesan et pain grillé.",
            es: "Pollo, lechuga, tomate cherry, parmesano y pan tostado.",
            it: "Pollo, lattuga, pomodorini, parmigiano e pane tostato."
          }
        },
        {
          id: "moorish-salads", price: "65", tags: ["vegan", "veg"],
          name: { en: "Moorish Salads", fr: "Salades mauresques", es: "Ensaladas moriscas", it: "Insalate moresche" },
          desc: {
            en: "Marinated cooked vegetables with olive oil, served with bread — zaalouk and taktouka.",
            fr: "Légumes cuits marinés à l'huile d'olive, servis avec du pain — zaalouk et taktouka.",
            es: "Verduras cocidas y marinadas con aceite de oliva, servidas con pan — zaalouk y taktouka.",
            it: "Verdure cotte e marinate con olio d'oliva, servite con pane — zaalouk e taktouka."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "breakfast",
      name: { en: "Breakfast", fr: "Petit-déjeuner", es: "Desayunos", it: "Colazione" },
      note: {
        en: "80 MAD each — served with orange juice, small water and mint tea.",
        fr: "80 MAD chacun — servi avec jus d'orange, petite eau et thé à la menthe.",
        es: "80 MAD cada uno — servido con zumo de naranja, agua pequeña y té con menta.",
        it: "80 MAD ciascuno — servito con succo d'arancia, acqua piccola e tè alla menta."
      },
      items: [
        {
          id: "fruit-pancakes", price: "80", tags: ["veg"],
          name: { en: "Seasonal Fruit Pancakes", fr: "Pancakes aux fruits de saison", es: "Tortitas con fruta de temporada", it: "Pancake con frutta di stagione" },
          desc: {
            en: "Three pancakes with seasonal fruit and honey.",
            fr: "Trois pancakes avec fruits de saison et miel.",
            es: "Tres tortitas con fruta de temporada y miel.",
            it: "Tre pancake con frutta di stagione e miele."
          }
        },
        {
          id: "muesli", price: "80", tags: ["veg"],
          name: { en: "Muesli", fr: "Muesli", es: "Muesli", it: "Muesli" },
          desc: {
            en: "Seasonal fruit, granola, yoghurt, honey, raisins, nuts and Oreo.",
            fr: "Fruits de saison, granola, yaourt, miel, raisins secs, fruits à coque et Oreo.",
            es: "Fruta de temporada, granola, yogur, miel, pasas, frutos secos y Oreo.",
            it: "Frutta di stagione, granola, yogurt, miele, uvetta, frutta secca e Oreo."
          }
        },
        {
          id: "fruity-crepe", price: "80", tags: ["veg"],
          name: { en: "Fruity Crêpe", fr: "Crêpe aux fruits", es: "Crepe de frutas", it: "Crêpe alla frutta" },
          desc: {
            en: "Seasonal fruit, honey and nuts.",
            fr: "Fruits de saison, miel et fruits à coque.",
            es: "Fruta de temporada, miel y frutos secos.",
            it: "Frutta di stagione, miele e frutta secca."
          }
        },
        {
          id: "fez-breakfast", price: "80", tags: [],
          name: { en: "Fez's Breakfast", fr: "Petit-déjeuner fassi", es: "Desayuno fasí", it: "Colazione di Fez" },
          desc: {
            en: "Khlii dried meat and eggs cooked in a tagine, served with bread.",
            fr: "Khlii (viande séchée) et œufs cuits en tajine, servis avec du pain.",
            es: "Khlii (carne curada) y huevos cocinados en tajín, servidos con pan.",
            it: "Khlii (carne essiccata) e uova cotte nella tajine, serviti con pane."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "pizza",
      name: { en: "Pizza", fr: "Pizzas", es: "Pizzas", it: "Pizze" },
      note: {
        en: "Choose tomato sauce or white sauce.",
        fr: "Au choix : sauce tomate ou sauce blanche.",
        es: "A elegir: salsa de tomate o salsa blanca.",
        it: "A scelta: salsa di pomodoro o salsa bianca."
      },
      items: [
        {
          id: "margherita", price: "65", tags: ["veg"],
          name: { en: "Margherita", fr: "Margherita", es: "Margarita", it: "Margherita" },
          desc: {
            en: "Mozzarella and fresh basil.",
            fr: "Mozzarella et basilic frais.",
            es: "Mozzarella y albahaca fresca.",
            it: "Mozzarella e basilico fresco."
          }
        },
        {
          id: "quattro-formaggi", price: "75", tags: ["veg"],
          name: { en: "Quattro Formaggi", fr: "Quatre fromages", es: "Cuatro quesos", it: "Quattro formaggi" },
          desc: {
            en: "Mozzarella, blue cheese, parmesan and edam.",
            fr: "Mozzarella, bleu, parmesan et edam.",
            es: "Mozzarella, queso azul, parmesano y edam.",
            it: "Mozzarella, gorgonzola, parmigiano ed edam."
          }
        },
        {
          id: "pizza-veggie", price: "75", tags: ["veg"],
          name: { en: "Veggie", fr: "Végétarienne", es: "Vegetariana", it: "Vegetariana" },
          desc: {
            en: "Mozzarella and seasonal vegetables.",
            fr: "Mozzarella et légumes de saison.",
            es: "Mozzarella y verduras de temporada.",
            it: "Mozzarella e verdure di stagione."
          }
        },
        {
          id: "four-seasons", price: "90", tags: [],
          name: { en: "Four Seasons", fr: "Quatre saisons", es: "Cuatro estaciones", it: "Quattro stagioni" },
          desc: {
            en: "Mozzarella, seafood, turkey ham, minced beef, chicken, bell pepper and olives.",
            fr: "Mozzarella, fruits de mer, jambon de dinde, bœuf haché, poulet, poivron et olives.",
            es: "Mozzarella, marisco, jamón de pavo, ternera picada, pollo, pimiento y aceitunas.",
            it: "Mozzarella, frutti di mare, prosciutto di tacchino, manzo macinato, pollo, peperone e olive."
          }
        },
        {
          id: "pepperoni", price: "80", tags: [],
          name: { en: "Pepperoni", fr: "Pepperoni", es: "Pepperoni", it: "Pepperoni" },
          desc: {
            en: "Mozzarella and pepperoni.",
            fr: "Mozzarella et pepperoni.",
            es: "Mozzarella y pepperoni.",
            it: "Mozzarella e pepperoni."
          }
        },
        {
          id: "mexican", price: "80", tags: [],
          name: { en: "Mexican", fr: "Mexicaine", es: "Mexicana", it: "Messicana" },
          desc: {
            en: "Mozzarella, chilli, chicken, sweetcorn, bell pepper and olives.",
            fr: "Mozzarella, piment, poulet, maïs, poivron et olives.",
            es: "Mozzarella, chile, pollo, maíz, pimiento y aceitunas.",
            it: "Mozzarella, peperoncino, pollo, mais, peperone e olive."
          }
        },
        {
          id: "pizza-seafood", price: "100", tags: [],
          name: { en: "Sea Food", fr: "Fruits de mer", es: "Marisco", it: "Frutti di mare" },
          desc: {
            en: "Mozzarella, seafood, mushroom, bell pepper and olives.",
            fr: "Mozzarella, fruits de mer, champignons, poivron et olives.",
            es: "Mozzarella, marisco, champiñones, pimiento y aceitunas.",
            it: "Mozzarella, frutti di mare, funghi, peperone e olive."
          }
        },
        {
          id: "pizza-bolognese", price: "95", tags: [],
          name: { en: "Bolognese", fr: "Bolognaise", es: "Boloñesa", it: "Bolognese" },
          desc: {
            en: "Mozzarella, minced beef and bell pepper.",
            fr: "Mozzarella, bœuf haché et poivron.",
            es: "Mozzarella, ternera picada y pimiento.",
            it: "Mozzarella, manzo macinato e peperone."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "pasta",
      name: { en: "Pasta", fr: "Pâtes", es: "Pasta", it: "Pasta" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "chicken-mushroom-pasta", price: "85", tags: [],
          name: { en: "Chicken & Mushroom", fr: "Poulet & champignons", es: "Pollo y champiñones", it: "Pollo e funghi" },
          desc: {
            en: "Tagliatelle with mushroom, chicken, creamy white sauce and parmesan.",
            fr: "Tagliatelles aux champignons, poulet, sauce crémeuse et parmesan.",
            es: "Tagliatelle con champiñones, pollo, salsa blanca cremosa y parmesano.",
            it: "Tagliatelle con funghi, pollo, salsa bianca cremosa e parmigiano."
          }
        },
        {
          id: "seafood-pasta", price: "100", tags: [],
          name: { en: "Sea Food", fr: "Fruits de mer", es: "Marisco", it: "Frutti di mare" },
          desc: {
            en: "Penne with seafood, white sauce and parmesan.",
            fr: "Penne aux fruits de mer, sauce blanche et parmesan.",
            es: "Penne con marisco, salsa blanca y parmesano.",
            it: "Penne con frutti di mare, salsa bianca e parmigiano."
          }
        },
        {
          id: "neapolitan", price: "70", tags: ["veg"],
          name: { en: "Neapolitan", fr: "Napolitaine", es: "Napolitana", it: "Napoletana" },
          desc: {
            en: "Spaghetti with home-made tomato sauce, olive oil, garlic and parmesan on top.",
            fr: "Spaghettis à la sauce tomate maison, huile d'olive, ail et parmesan.",
            es: "Espaguetis con salsa de tomate casera, aceite de oliva, ajo y parmesano por encima.",
            it: "Spaghetti con salsa di pomodoro fatta in casa, olio d'oliva, aglio e parmigiano."
          }
        },
        {
          id: "spaghetti-bolognese", price: "90", tags: [],
          name: { en: "Spaghetti Bolognese", fr: "Spaghettis bolognaise", es: "Espaguetis a la boloñesa", it: "Spaghetti alla bolognese" },
          desc: {
            en: "Spaghetti with minced beef cooked in tomato sauce, parmesan on top.",
            fr: "Spaghettis au bœuf haché mijoté à la sauce tomate, parmesan.",
            es: "Espaguetis con ternera picada cocinada en salsa de tomate y parmesano por encima.",
            it: "Spaghetti con manzo macinato cotto in salsa di pomodoro e parmigiano."
          }
        },
        {
          id: "gf-pasta", price: "+30", tags: ["gf"],
          name: { en: "Gluten-free pasta", fr: "Pâtes sans gluten", es: "Pasta sin gluten", it: "Pasta senza glutine" },
          desc: {
            en: "Swap any pasta for our gluten-free option.",
            fr: "Remplacez les pâtes par notre option sans gluten.",
            es: "Cambia cualquier pasta por nuestra opción sin gluten.",
            it: "Sostituisci la pasta con la nostra opzione senza glutine."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "sides",
      name: { en: "Sides", fr: "Accompagnements", es: "Guarniciones", it: "Contorni" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "french-fries", price: "45", tags: ["vegan", "veg"],
          name: { en: "French Fries", fr: "Frites", es: "Patatas fritas", it: "Patatine fritte" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "six-falafel", price: "45", tags: ["vegan", "veg"],
          name: { en: "6 Falafel", fr: "6 falafels", es: "6 falafel", it: "6 falafel" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "moroccan-salad", price: "40", tags: ["vegan", "veg"],
          name: { en: "Moroccan Salad", fr: "Salade marocaine", es: "Ensalada marroquí", it: "Insalata marocchina" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "avocado-toast", price: "50", tags: ["veg"],
          name: { en: "Avocado Toast", fr: "Toast à l'avocat", es: "Tostada de aguacate", it: "Toast con avocado" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "garlic-toast", price: "35", tags: ["veg"],
          name: { en: "Garlic Toast", fr: "Pain à l'ail", es: "Pan de ajo", it: "Pane all'aglio" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "sauteed-vegetables", price: "50", tags: ["vegan", "veg"],
          name: { en: "Sautéed Vegetables", fr: "Légumes sautés", es: "Verduras salteadas", it: "Verdure saltate" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "rice", price: "30", tags: ["vegan", "veg"],
          name: { en: "Rice", fr: "Riz", es: "Arroz", it: "Riso" },
          desc: { en: "", fr: "", es: "", it: "" }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "desserts",
      name: { en: "Desserts", fr: "Desserts", es: "Postres", it: "Dolci" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "moroccan-dessert", price: "65", tags: ["veg"],
          name: { en: "Moroccan Dessert", fr: "Dessert marocain", es: "Postre marroquí", it: "Dolce marocchino" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "ice-cream", price: "65", tags: ["veg"],
          name: { en: "Ice Cream", fr: "Glace", es: "Helado", it: "Gelato" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "fruit-salad", price: "65", tags: ["vegan", "veg"],
          name: { en: "Fruit Salad", fr: "Salade de fruits", es: "Macedonia de frutas", it: "Macedonia di frutta" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "banana-nutella-pancakes", price: "65", tags: ["veg"],
          name: { en: "Banana Nutella Pancakes", fr: "Pancakes banane-Nutella", es: "Tortitas de plátano y Nutella", it: "Pancake banana e Nutella" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "banana-nutella-crepe", price: "65", tags: ["veg"],
          name: { en: "Banana Nutella Crêpe", fr: "Crêpe banane-Nutella", es: "Crepe de plátano y Nutella", it: "Crêpe banana e Nutella" },
          desc: { en: "", fr: "", es: "", it: "" }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "hot-drinks",
      name: { en: "Hot Drinks", fr: "Boissons chaudes", es: "Bebidas calientes", it: "Bevande calde" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "espresso-americano", price: "20", tags: ["vegan", "veg"],
          name: { en: "Espresso, Americano", fr: "Expresso, americano", es: "Espresso, americano", it: "Espresso, americano" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "hot-chocolate", price: "25", tags: ["veg"],
          name: { en: "Hot Chocolate", fr: "Chocolat chaud", es: "Chocolate caliente", it: "Cioccolata calda" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "flat-white", price: "25", tags: ["veg"],
          name: { en: "Flat White", fr: "Flat white", es: "Flat white", it: "Flat white" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "cappuccino-mocha", price: "30", tags: ["veg"],
          name: { en: "Cappuccino, Mocha", fr: "Cappuccino, moka", es: "Capuchino, moca", it: "Cappuccino, mocha" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "chocolate-fondue", price: "35", tags: ["veg"],
          name: { en: "Chocolate Fondue", fr: "Fondue au chocolat", es: "Fondue de chocolate", it: "Fonduta di cioccolato" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "hot-sweet-almond", price: "35", tags: ["veg"],
          name: { en: "Hot Sweet Almond", fr: "Lait d'amande sucré chaud", es: "Almendra dulce caliente", it: "Mandorla dolce calda" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "moroccan-tea", price: "20", tags: ["vegan", "veg"],
          name: {
            en: "Moroccan Tea — mint / verbena / herbs",
            fr: "Thé marocain — menthe / verveine / herbes",
            es: "Té marroquí — menta / hierbaluisa / hierbas",
            it: "Tè marocchino — menta / verbena / erbe"
          },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "spiced-coffee", price: "25", tags: ["vegan", "veg"],
          name: { en: "Moroccan Spiced Coffee", fr: "Café marocain aux épices", es: "Café marroquí especiado", it: "Caffè marocchino speziato" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "ginger-lemon-honey", price: "35", tags: ["veg"],
          name: { en: "Hot Ginger, Lemon & Honey", fr: "Gingembre, citron & miel", es: "Jengibre, limón y miel", it: "Zenzero, limone e miele" },
          desc: { en: "", fr: "", es: "", it: "" }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "cold-drinks",
      name: { en: "Cold Drinks", fr: "Boissons fraîches", es: "Bebidas frías", it: "Bevande fredde" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "iced-tea", price: "35", tags: ["vegan", "veg"],
          name: { en: "Iced Tea — peach / lemon", fr: "Thé glacé — pêche / citron", es: "Té helado — melocotón / limón", it: "Tè freddo — pesca / limone" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "orange-juice", price: "30", tags: ["vegan", "veg"],
          name: { en: "Orange Juice", fr: "Jus d'orange", es: "Zumo de naranja", it: "Succo d'arancia" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "lemon-juice", price: "35", tags: ["vegan", "veg"],
          name: { en: "Lemon Juice", fr: "Jus de citron", es: "Zumo de limón", it: "Succo di limone" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "mint-lemonade", price: "40", tags: ["vegan", "veg"],
          name: { en: "Mint Lemonade", fr: "Citronnade à la menthe", es: "Limonada con menta", it: "Limonata alla menta" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "fruit-smoothie", price: "45", tags: ["veg"],
          name: { en: "Fruit Smoothie", fr: "Smoothie aux fruits", es: "Batido de frutas", it: "Frullato di frutta" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "banana-lassi", price: "45", tags: ["veg"],
          name: { en: "Banana Lassi", fr: "Lassi à la banane", es: "Lassi de plátano", it: "Lassi alla banana" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "mango-lassi", price: "65", tags: ["veg"],
          name: { en: "Mango Lassi", fr: "Lassi à la mangue", es: "Lassi de mango", it: "Lassi al mango" },
          desc: { en: "", fr: "", es: "", it: "" }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "soft-drinks",
      name: { en: "Soft Drinks & Water", fr: "Sodas & eaux", es: "Refrescos y aguas", it: "Bibite e acque" },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "nonalcoholic-beer-redbull", price: "45 / 35", tags: [],
          name: {
            en: "Non-alcoholic beer / Red Bull",
            fr: "Bière sans alcool / Red Bull",
            es: "Cerveza sin alcohol / Red Bull",
            it: "Birra analcolica / Red Bull"
          },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "small-water", price: "10", tags: ["vegan", "veg"],
          name: {
            en: "Small water — still or sparkling",
            fr: "Petite eau — plate ou gazeuse",
            es: "Agua pequeña — sin gas o con gas",
            it: "Acqua piccola — naturale o frizzante"
          },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "big-water", price: "20", tags: ["vegan", "veg"],
          name: {
            en: "Large water — still or sparkling",
            fr: "Grande eau — plate ou gazeuse",
            es: "Agua grande — sin gas o con gas",
            it: "Acqua grande — naturale o frizzante"
          },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "sodas", price: "25", tags: ["vegan", "veg"],
          name: { en: "Sodas", fr: "Sodas", es: "Refrescos", it: "Bibite" },
          desc: {
            en: "Coca-Cola, Coca-Cola Zero, Hawai, Schweppes lemon, Schweppes tonic, Sprite, Poms, Orangina.",
            fr: "Coca-Cola, Coca-Cola Zero, Hawai, Schweppes citron, Schweppes tonic, Sprite, Poms, Orangina.",
            es: "Coca-Cola, Coca-Cola Zero, Hawai, Schweppes limón, Schweppes tónica, Sprite, Poms, Orangina.",
            it: "Coca-Cola, Coca-Cola Zero, Hawai, Schweppes limone, Schweppes tonica, Sprite, Poms, Orangina."
          }
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      id: "mocktails",
      name: {
        en: "Mocktails & Milkshakes",
        fr: "Mocktails & milkshakes",
        es: "Mocktails y batidos",
        it: "Mocktail e frappè"
      },
      note: { en: "", fr: "", es: "", it: "" },
      items: [
        {
          id: "mojito", price: "65", tags: ["vegan", "veg"],
          name: { en: "Mojito", fr: "Mojito", es: "Mojito", it: "Mojito" },
          desc: {
            en: "Alcohol-free, with lime and fresh mint.",
            fr: "Sans alcool, citron vert et menthe fraîche.",
            es: "Sin alcohol, con lima y menta fresca.",
            it: "Analcolico, con lime e menta fresca."
          }
        },
        {
          id: "tropical", price: "75", tags: ["vegan", "veg"],
          name: { en: "Tropical", fr: "Tropical", es: "Tropical", it: "Tropical" },
          desc: {
            en: "Mango and pineapple.",
            fr: "Mangue et ananas.",
            es: "Mango y piña.",
            it: "Mango e ananas."
          }
        },
        {
          id: "almond-milkshake", price: "40", tags: ["veg"],
          name: { en: "Almond Milkshake", fr: "Milkshake à l'amande", es: "Batido de almendra", it: "Frappè alla mandorla" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "oreo-milkshake", price: "30", tags: ["veg"],
          name: { en: "Oreo Milkshake", fr: "Milkshake Oreo", es: "Batido de Oreo", it: "Frappè Oreo" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "avocado-milkshake", price: "40", tags: ["veg"],
          name: { en: "Avocado Milkshake", fr: "Milkshake à l'avocat", es: "Batido de aguacate", it: "Frappè all'avocado" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "vanilla-milkshake", price: "30", tags: ["veg"],
          name: { en: "Vanilla Milkshake", fr: "Milkshake à la vanille", es: "Batido de vainilla", it: "Frappè alla vaniglia" },
          desc: { en: "", fr: "", es: "", it: "" }
        },
        {
          id: "chocolate-milkshake", price: "30", tags: ["veg"],
          name: { en: "Chocolate Milkshake", fr: "Milkshake au chocolat", es: "Batido de chocolate", it: "Frappè al cioccolato" },
          desc: { en: "", fr: "", es: "", it: "" }
        }
      ]
    }
  ],

  /* Footnotes printed at the bottom of the menu. */
  footnotes: {
    en: [
      "A 10% service charge is added to your bill.",
      "Please tell your waiter about any allergy or dietary requirement.",
      "Happy to cook something that isn't on the menu — just ask."
    ],
    fr: [
      "Un service de 10 % est ajouté à l'addition.",
      "Merci de signaler toute allergie ou régime particulier à votre serveur.",
      "Nous cuisinons volontiers un plat hors carte — demandez-nous."
    ],
    es: [
      "Se añade un 10 % de servicio a la cuenta.",
      "Informe a su camarero de cualquier alergia o dieta especial.",
      "Podemos preparar platos que no están en la carta — solo pídalo."
    ],
    it: [
      "Un servizio del 10% viene aggiunto al conto.",
      "Segnalate al cameriere qualsiasi allergia o esigenza alimentare.",
      "Prepariamo volentieri piatti fuori menu — basta chiedere."
    ]
  }
};
