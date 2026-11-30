/*
  Ricette di Kushal's Kitchen.
  Per aggiungere una ricetta: copia un blocco { ... }, cambia "slug" (usato nell'indirizzo
  ricetta.html?r=slug), metti la foto in img/ con lo stesso nome (slug.jpg e slug-sm.jpg)
  e aggiorna i testi. Le ricette in cima all'elenco sono le più recenti.
  NB: i testi qui sotto sono SEGNAPOSTO da sostituire con quelli reali.
*/
window.RICETTE = [
  {
    slug: "mezze-maniche",
    titolo: "Mezze maniche, tartare e pesto di prezzemolo",
    categoria: "Primi",
    data: "2026-11-20",
    tempo: "40 min",
    porzioni: 2,
    difficolta: "Media",
    orientamento: "orizzontale",
    alt: "Mezze maniche disposte in verticale su un letto di pesto verde, con tartare di manzo, stracciatella e pomodorini confit",
    intro: "Le mezze maniche messe in piedi, una per una, diventano piccoli bicchieri da riempire. Dentro la tartare, intorno un pesto di prezzemolo brillante e qualche pomodorino confit per la dolcezza.",
    ingredienti: [
      "160 g di mezze maniche",
      "150 g di manzo per tartare (scamone o filetto)",
      "1 mazzo di prezzemolo",
      "30 g di mandorle pelate",
      "80 ml di olio extravergine d'oliva",
      "60 g di stracciatella",
      "8 pomodorini confit",
      "Olive taggiasche, sale, pepe nero"
    ],
    procedimento: [
      "Frulla il prezzemolo con le mandorle, l'olio, un cubetto di ghiaccio e un pizzico di sale fino a ottenere un pesto liscio e verde acceso.",
      "Batti il manzo al coltello, condiscilo con olio, sale e pepe e tienilo in frigo fino al momento di servire.",
      "Cuoci le mezze maniche in abbondante acqua salata, scolale al dente e raffreddale velocemente con un filo d'olio perché restino separate.",
      "Stendi il pesto sul fondo del piatto e disponi le mezze maniche in piedi, una accanto all'altra.",
      "Riempi ogni mezza manica con un po' di tartare, aggiungi qualche cucchiaino di stracciatella, i pomodorini confit e le olive. Finisci con pepe macinato al momento."
    ],
    consiglio: "Il cubetto di ghiaccio nel frullatore non è un vezzo: tiene basso il calore delle lame e il pesto resta verde anche dopo un'ora."
  },
  {
    slug: "spiedini-manzo",
    titolo: "Cube di Picanha su Shokupan e riduzione al Vino Rosso",
    categoria: "Antipasti",
    data: "2026-11-14",
    tempo: "20 minuti",
    porzioni: "1/2",
    difficolta: "Media",
    orientamento: "orizzontale",
    alt: "Tre spiedini di Picanha piastrato su Cube di Shokupan tostato, con scaglie di formaggio, basilico e riduzione di vino rosso",
    intro: "Picanha al sangue cotto alla piastra accompagnata con dello Cube di Shokupan al burro, mousse di philadelphia e con della colata della Riduzione di Vino Rosso infine con dell'olio al limone, Scaglie di Grana e infine del Basilico fresco.",
    ingredienti: [
      "3 pezzi Cube Shokupan al burro",
      "3 spiedini di Picanha da 40g l'uno",
      "100ml di vino rosso",
      "Olio al limone q.b",
      "Mousse di philadelphia q.b",
      "Grana stagionato a scaglie",
      "Basilico fresco, sale, zucchero"
    ],
    procedimento: [
      "Riduzione al vino rosso, In una padella, far appassire la cipolla rossa con lo zucchero, l’aceto balsamico e mezzo bicchiere d’acqua. Lasciare cuocere a fuoco medio, mescolando di tanto in tanto, fino a ottenere una riduzione caramellata. A questo punto, aggiungere il vino rosso e proseguire la cottura a fuoco dolce per alcuni minuti, lasciando evaporare la parte alcolica e ridurre il composto fino a raggiungere una consistenza densa e vellutata. Infine, filtrare la preparazione attraverso un setaccio a maglia fine, così da eliminare i residui della cipolla e ottenere una salsa liscia, lucida, concentrata e dal gusto intenso, ideale per accompagnare e valorizzare il piatto.",
      "Picanha piastrata per ottenere la reazione di Maillard e all'interno al sangue.",
      "3 Cube di Shokupan tostato in padella al burro.",
      "Taglia il pan brioche in rettangoli e tostalo in padella con il burro fino a doratura.",
      "Mousse di philadelphia, aggiungere 50g di philadelphia e 100ml di panna e montare tutto lentamente per ottenere una crema."
    ],
    consiglio: "Se la riduzione diventa troppo densa, aggiungi un cucchiaio d'acqua calda fuori dal fuoco: torna lucida in un attimo."
  },
  {
    slug: "pollo-cavolo",
    titolo: "Pollo, cavolo rosso arrostito e salsa al peperone",
    categoria: "Secondi",
    data: "2026-11-08",
    tempo: "45 min",
    porzioni: 2,
    difficolta: "Facile",
    orientamento: "orizzontale",
    alt: "Petto di pollo coperto da salsa arancione al peperone, cavolo rosso arrostito, pomodorini e songino su un piatto bianco",
    intro: "Un secondo colorato che si prepara in meno di un'ora. Il cavolo rosso arrostito diventa croccante ai bordi, la salsa al peperone dà dolcezza e un filo di yogurt rinfresca tutto.",
    ingredienti: [
      "2 petti di pollo",
      "1/4 di cavolo rosso",
      "2 peperoni rossi arrostiti",
      "1 cucchiaino di paprika dolce",
      "3 cucchiai di yogurt greco",
      "Pomodorini, songino",
      "Olio extravergine, sale, pepe"
    ],
    procedimento: [
      "Taglia il cavolo rosso a listarelle, condiscilo con olio e sale e arrostiscilo in forno a 220 °C per 20 minuti.",
      "Frulla i peperoni arrostiti con la paprika, un filo d'olio e un pizzico di sale fino a ottenere una crema liscia.",
      "Cuoci il pollo in padella, prima dal lato della pelle, finché è dorato fuori e succoso dentro. Lascialo riposare cinque minuti.",
      "Allunga lo yogurt con un cucchiaio d'acqua e un pizzico di sale per renderlo fluido.",
      "Taglia il pollo, coprilo con la salsa al peperone, aggiungi il cavolo, i pomodorini, il songino e un filo di yogurt."
    ],
    consiglio: "Lascia riposare il pollo prima di tagliarlo: i succhi restano dentro e la carne non si asciuga."
  },
  {
    slug: "crostini-tartare",
    titolo: "Crostini di tartare, verdure croccanti e riduzione di vino",
    categoria: "Antipasti",
    data: "2026-10-30",
    tempo: "25 min",
    porzioni: 2,
    difficolta: "Facile",
    orientamento: "verticale",
    alt: "Due crostini con tartare di manzo, dadolata di verdure e scaglie di formaggio, circondati da gocce di riduzione al vino rosso",
    intro: "Pane tostato, tartare battuta al coltello e una dadolata di verdure croccanti. La riduzione di vino disegnata sul piatto fa da salsa e da cornice.",
    ingredienti: [
      "200 g di manzo per tartare",
      "2 fette di pan brioche o pane di semola",
      "1/2 costa di sedano, 1/2 zucchina, 1 scalogno",
      "150 ml di vino rosso",
      "1 cucchiaio di zucchero",
      "Grana a scaglie, basilico",
      "Olio extravergine, sale, pepe"
    ],
    procedimento: [
      "Fai ridurre il vino rosso con lo zucchero a fuoco dolce finché diventa sciropposo. Lascialo raffreddare.",
      "Taglia sedano, zucchina e scalogno a dadini piccolissimi e condiscili con olio e sale.",
      "Batti il manzo al coltello e condiscilo con olio, sale e pepe.",
      "Tosta il pane in padella finché è croccante fuori e morbido dentro.",
      "Componi i crostini con la tartare, la dadolata, le scaglie di grana e il basilico. Decora il piatto con la riduzione."
    ],
    consiglio: "Taglia la carne con un coltello ben affilato e appena tolta dal frigo: i pezzi restano netti e la tartare non si scalda."
  },
  {
    slug: "pera-caramellata",
    titolo: "Pera caramellata, crema al mascarpone e crumble",
    categoria: "Dolci",
    data: "2026-10-22",
    tempo: "35 min",
    porzioni: 4,
    difficolta: "Facile",
    orientamento: "verticale",
    alt: "Mezza pera caramellata lucida accanto a una quenelle di crema bianca e a un crumble dorato, in un piatto di ceramica puntinata",
    intro: "Un dolce d'autunno fatto di consistenze: la pera morbida e lucida di caramello, la crema fredda e il crumble che scrocchia sotto il cucchiaio.",
    ingredienti: [
      "2 pere Kaiser",
      "80 g di zucchero di canna",
      "40 g di burro",
      "250 g di mascarpone",
      "100 ml di panna fresca",
      "100 g di farina, 60 g di burro freddo, 50 g di zucchero per il crumble",
      "1 pizzico di cannella"
    ],
    procedimento: [
      "Prepara il crumble: lavora con la punta delle dita farina, burro freddo e zucchero, poi cuoci le briciole in forno a 180 °C per 12-15 minuti.",
      "Monta il mascarpone con la panna e un cucchiaio di zucchero fino a ottenere una crema soda.",
      "Taglia le pere a metà, elimina il torsolo e caramellale in padella con burro e zucchero di canna, girandole spesso.",
      "Deglassa la padella con due cucchiai d'acqua per ottenere una salsa al caramello.",
      "Nel piatto metti il crumble, una quenelle di crema, la pera ancora tiepida e la salsa."
    ],
    consiglio: "Servi la pera tiepida e la crema fredda: è il contrasto di temperatura a rendere il dolce interessante."
  },
  {
    slug: "semifreddo-caramello",
    titolo: "Semifreddo alla vaniglia, gianduia e fili di caramello",
    categoria: "Dolci",
    data: "2026-10-15",
    tempo: "5 ore",
    porzioni: 6,
    difficolta: "Impegnativa",
    orientamento: "verticale",
    alt: "Cupola di semifreddo bianco con crema di gianduia e fili sottili di caramello dorato, su un letto di crumble",
    intro: "Una cupola di semifreddo, una colata di gianduia e un nido di fili di caramello tirati a mano. Il crumble sotto tiene tutto insieme.",
    ingredienti: [
      "3 tuorli",
      "90 g di zucchero",
      "300 ml di panna fresca",
      "1 bacca di vaniglia",
      "80 g di crema gianduia",
      "100 g di zucchero per i fili di caramello",
      "Crumble al burro (come per la pera caramellata)"
    ],
    procedimento: [
      "Monta i tuorli con lo zucchero e i semi di vaniglia finché sono chiari e spumosi.",
      "Semimonta la panna e incorporala ai tuorli con movimenti delicati dal basso verso l'alto.",
      "Versa il composto in stampi a semisfera e lascia in freezer per almeno quattro ore.",
      "Scalda lo zucchero in un pentolino fino a un caramello biondo, poi lascialo intiepidire un attimo e tiralo con una forchetta su un mestolo unto per creare i fili.",
      "Sforma il semifreddo sul crumble, completa con la gianduia leggermente scaldata e i fili di caramello appena prima di servire."
    ],
    consiglio: "I fili di caramello temono l'umidità: preparali all'ultimo momento e tienili lontani dal vapore della cucina."
  }
];
