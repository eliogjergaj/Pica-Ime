/**
 * Albanian (primary) dictionary. The English file must have the same shape (enforced by the
 * `Dictionary` type). Placeholders like {count} are filled with `fill()` from lib/i18n.
 */
const sq = {
  meta: {
    siteName: 'PICA IME',
    home: {
      title: 'PICA IME – Pica artizanale në Tiranë | Porosi online me dërgesë',
      description:
        'Pica të freskëta me brumë 48 orësh, përbërës italianë dhe furrë druri. Shikoni menunë, zgjidhni madhësinë dhe porositni online me dërgesë në Tiranë.',
    },
    menu: {
      title: 'Menyja – Pica, shtesa, pije dhe ëmbëlsira | PICA IME',
      description:
        'Menyja e plotë e PICA IME: pica klasike, speciale, me mish, vegjetariane dhe premium, me çmime për çdo madhësi. Porositni online me dërgesë në Tiranë.',
    },
    about: {
      title: 'Rreth nesh – Historia dhe filozofia jonë | PICA IME',
      description:
        'Njihuni me PICA IME: brumë i fermentuar ngadalë, përbërës të zgjedhur me kujdes dhe pasion për picën e vërtetë. Historia e picerisë sonë në Tiranë.',
    },
    offers: {
      title: 'Ofertat – Oferta familjare, kombo dhe speciale | PICA IME',
      description:
        'Ofertat aktuale të PICA IME: oferta familjare, pica me pije, speciale e fundjavës dhe kombo për dy. Kurseni në porosinë tuaj të ardhshme.',
    },
    contact: {
      title: 'Kontakt – Adresa, orari dhe porositë | PICA IME',
      description:
        'Adresa, numri i telefonit, WhatsApp dhe orari i PICA IME në Tiranë. Na shkruani ose porositni për dërgesë dhe marrje në lokal.',
    },
    checkout: {
      title: 'Përfundo porosinë | PICA IME',
      description: 'Plotësoni të dhënat dhe dërgoni porosinë tuaj në WhatsApp.',
    },
  },

  common: {
    currencySuffix: 'lekë',
    from: 'nga',
    close: 'Mbyll',
    back: 'Kthehu',
    or: 'ose',
    demoNotice: 'Faqe demonstruese: adresa, telefoni dhe numri i WhatsApp janë fiktivë.',
  },

  nav: {
    home: 'Kreu',
    menu: 'Menyja',
    about: 'Rreth nesh',
    offers: 'Ofertat',
    contact: 'Kontakt',
    orderNow: 'Porosit tani',
    cart: 'Shporta',
    cartWithCount: 'Shporta, {count} artikuj',
    openMenu: 'Hap menunë e navigimit',
    closeMenu: 'Mbyll menunë e navigimit',
    language: 'Gjuha',
    switchTo: 'Shiko faqen në shqip',
    skipToContent: 'Kalo te përmbajtja',
    mainNav: 'Navigimi kryesor',
    breadcrumb: 'Gjurma e navigimit',
  },

  hero: {
    eyebrow: 'Pizzeria artizanale · Tiranë',
    title: 'Shija e vërtetë e picës, në çdo kafshatë.',
    text: 'Brumë që pushon 48 orë, domate San Marzano, mocarelë e freskët dhe furrë që arrin 450°C. Ne e përgatisim picën ashtu siç duhet, dhe ua sjellim të nxehtë deri te dera.',
    ctaMenu: 'Shiko menunë',
    ctaOrder: 'Porosit tani',
    facts: [
      { value: '48 orë', label: 'fermentim i brumit' },
      { value: '450°C', label: 'furrë me dru' },
      { value: '30–45 min', label: 'dërgesë në Tiranë' },
    ],
    imageAlt: 'Pica e sapopjekur mbi një dërrasë druri përpara një furre me dru të ndezur',
  },

  featured: {
    eyebrow: 'Më të porositurat',
    title: 'Picat që klientët tanë duan më shumë',
    text: 'Nga Margherita klasike te Tartufi me porçini, secila përgatitet me dorë sapo e porositni.',
    viewAll: 'Shiko të gjithë menunë',
  },

  product: {
    from: 'nga',
    addToCart: 'Shto në shportë',
    addShort: 'Shto',
    added: 'U shtua në shportë',
    viewDetails: 'Shiko detajet',
    detailsOf: 'Detajet e {name}',
    ingredients: 'Përbërësit',
    size: 'Madhësia',
    chooseSize: 'Zgjidhni madhësinë',
    quantity: 'Sasia',
    increase: 'Shto një',
    decrease: 'Hiq një',
    vegetarian: 'Vegjetariane',
    spicy: 'Pikante',
    badges: { bestseller: 'Më e shitura', new: 'E re', spicy: 'Pikante', chef: 'Zgjedhja e shefit' },
    unavailable: 'Përkohësisht e padisponueshme',
    allergyNote: 'Keni alergji ose doni të hiqni një përbërës? Shkruajeni te shënimet e porosisë.',
    total: 'Totali',
  },

  highlights: {
    eyebrow: 'Pse PICA IME',
    title: 'Çdo pica nis shumë përpara se të ndizet furra',
    items: [
      { title: 'Përbërës të freskët', text: 'Perime nga fermerët vendas çdo mëngjes, domate San Marzano dhe mocarelë fior di latte.' },
      { title: 'Përgatitje me kujdes', text: 'Brumë i fermentuar ngadalë për 48 orë: më i lehtë, më aromatik dhe më i tretshëm.' },
      { title: 'Receta të zgjedhura', text: 'Receta klasike italiane dhe kombinime tona, të testuara derisa të jenë të përsosura.' },
      { title: 'Porosi e lehtë', text: 'Zgjidhni picën dhe madhësinë, pastaj dërgoni porosinë në WhatsApp me një klik.' },
      { title: 'Dërgesë e shpejtë', text: 'Në Tiranë brenda 30–45 minutave, e paketuar që të mbërrijë e nxehtë dhe krokante.' },
    ],
  },

  offersSection: {
    eyebrow: 'Ofertat e javës',
    title: 'Më shumë shije, më pak shpenzim',
    text: 'Oferta të menduara për drekën, për familjen dhe për mbrëmjet me miqtë.',
    viewAll: 'Të gjitha ofertat',
    order: 'Porosit ofertën',
    includes: 'Përfshin',
    conditions: 'Kushtet',
    regularPrice: 'Çmimi i rregullt',
  },

  aboutPreview: {
    eyebrow: 'Historia jonë',
    title: 'Një piceri e vogël me standarde të mëdha',
    text: 'PICA IME lindi nga një ide e thjeshtë: pica e mirë nuk ka nevojë për shkurtesa. Ne e përgatisim brumin çdo ditë, i zgjedhim përbërësit vetë dhe e pjekim çdo picë në momentin që e porositni.',
    text2: 'Nga furra jonë në Tiranë dalin çdo ditë qindra pica, por secila trajtohet si e para.',
    cta: 'Lexoni historinë tonë',
    imageAlt: 'Kore pice e pjekur në furrë druri me gjethe borziloku, nga afër',
  },

  contactPreview: {
    eyebrow: 'Na vizitoni',
    title: 'Hani te ne ose porositni në shtëpi',
    address: 'Adresa',
    phone: 'Telefoni',
    hours: 'Orari',
    ordering: 'Mënyrat e porosisë',
    orderingText: 'Dërgesë në shtëpi, marrje në lokal ose porosi direkte në WhatsApp.',
    whatsapp: 'Shkruani në WhatsApp',
    call: 'Telefononi',
    directions: 'Merrni udhëzimet',
    moreInfo: 'Të gjitha të dhënat e kontaktit',
  },

  menuPage: {
    eyebrow: 'Menyja jonë',
    h1: 'Menyja e PICA IME',
    intro: 'Pica të përgatitura me dorë në katër madhësi, shtesa, pije dhe ëmbëlsira të ditës. Zgjidhni madhësinë dhe çmimi përditësohet menjëherë.',
    searchLabel: 'Kërkoni në meny',
    searchPlaceholder: 'Kërkoni picë ose përbërës…',
    all: 'Të gjitha',
    featuredOnly: 'Më të preferuarat',
    vegetarianOnly: 'Vegjetariane',
    categoriesLabel: 'Kategoritë e menysë',
    filtersLabel: 'Filtrat',
    results: '{count} produkte',
    resultsOne: '1 produkt',
    noResults: 'Nuk gjetëm asnjë produkt për kërkimin tuaj.',
    clearFilters: 'Pastro filtrat',
    sizesNote: 'Madhësitë e picave: E vogël 26 cm · Mesatare 30 cm · E madhe 36 cm · Familjare 45 cm',
  },

  aboutPage: {
    eyebrow: 'Rreth nesh',
    h1: 'Pica e bërë me durim, me dorë dhe me zemër',
    intro: 'PICA IME është një piceri artizanale në Tiranë. Ne besojmë se pica e mirë ndërtohet nga gjërat e thjeshta: brumë i pushuar mirë, përbërës të vërtetë dhe një furrë shumë e nxehtë.',
    story: {
      title: 'Si filloi gjithçka',
      paragraphs: [
        'Gjithçka nisi në një kuzhinë të vogël, me një furrë me dru dhe me një recetë brumi që e përmirësuam për muaj të tërë. Donim një picë që të ishte e lehtë, me kore të fryrë e krokante, dhe me shije që të të kujtonte Italinë, por që të ndihej si në shtëpi.',
        'Sot PICA IME është një vend ku vijnë familjet, miqtë dhe kolegët, dhe një kuzhinë që çdo mbrëmje dërgon pica të nxehta në të gjithë Tiranën. Receta jonë e brumit ka mbetur e njëjta.',
      ],
    },
    philosophy: {
      title: 'Filozofia jonë',
      text: 'Më pak përbërës, por më të mirë. Nuk mbulojmë picën me gjithçka që kemi në frigorifer: çdo kombinim ka arsyen e vet dhe çdo përbërës duhet të ndihet.',
    },
    pillars: [
      { title: 'Përbërës të zgjedhur', text: 'Domate San Marzano, mocarelë fior di latte, vaj ulliri ekstra i virgjër dhe perime të stinës nga fermerë vendas.' },
      { title: 'Brumë 48 orësh', text: 'Miell italian i tipit 00, ujë, kripë dhe pak maja. Fermentimi i gjatë e bën brumin më të lehtë dhe më aromatik.' },
      { title: 'Pjekje në 450°C', text: 'Në furrën tonë me dru pica piqet në rreth 90 sekonda: kore me njolla, qendër e butë dhe djathë i shkrirë në pikën e duhur.' },
      { title: 'Klienti në qendër', text: 'Nëse diçka nuk është ashtu siç e prisnit, na tregoni. E rregullojmë, sepse kënaqësia juaj është masa e punës sonë.' },
    ],
    preparation: {
      title: 'Nga brumi te kutia',
      steps: [
        { title: 'Brumi', text: 'Përgatitet çdo ditë dhe pushon 48 orë në temperaturë të kontrolluar.' },
        { title: 'Hapja me dorë', text: 'Çdo top brumi hapet me dorë, pa okllai, që të ruajë ajrin në kore.' },
        { title: 'Përbërësit', text: 'Shtohen në sasinë e duhur, me përbërësit delikatë pas pjekjes.' },
        { title: 'Furra', text: 'Rreth 90 sekonda në 450°C, me rrotullim të vazhdueshëm për pjekje të njëtrajtshme.' },
      ],
    },
    commitment: {
      title: 'Premtimi ynë',
      text: 'Çdo picë që del nga kuzhina jonë duhet të jetë një picë që do t’ia shërbenim familjes sonë. Ky është standardi ynë, çdo ditë.',
    },
    cta: 'Shikoni menunë',
    imageAlts: {
      interior: 'Salla e restorantit me tavolina druri dhe dritë të ngrohtë',
      tomatoes: 'Domate të kuqe të freskëta me pika uji',
      oven: 'Pica Margherita e pjekur në furrë me dru me flakë në sfond',
      table: 'Pica Margherita me borzilok mbi një tavolinë mermeri',
    },
  },

  offersPage: {
    eyebrow: 'Promocione',
    h1: 'Ofertat aktive të PICA IME',
    intro: 'Oferta të përzgjedhura për drekën, familjen dhe festat. Shtojini në shportë dhe na tregoni zgjedhjet tuaja te shënimet e porosisë.',
    empty: 'Aktualisht nuk ka oferta aktive. Kthehuni së shpejti!',
    note: 'Ofertat nuk kombinohen me njëra-tjetrën. Çmimet janë në lekë dhe përfshijnë TVSH-në.',
  },

  contactPage: {
    eyebrow: 'Kontakt',
    h1: 'Na kontaktoni',
    intro: 'Për porosi, rezervime grupesh ose pyetje, jemi një mesazh larg. Na shkruani në WhatsApp, na telefononi ose plotësoni formularin më poshtë.',
    infoTitle: 'Informacion',
    whatsapp: 'WhatsApp',
    email: 'Email',
    social: 'Na ndiqni',
    mapTitle: 'Harta: vendndodhja e PICA IME',
    mapLoad: 'Shfaq hartën',
    mapConsent: 'Harta ngarkohet nga Google Maps.',
    openInMaps: 'Hap në Google Maps',
    form: {
      title: 'Dërgoni një mesazh',
      intro: 'Mesazhi hapet në WhatsApp, gati për ta dërguar te ne.',
      name: 'Emri dhe mbiemri',
      phone: 'Numri i telefonit',
      subject: 'Tema',
      subjects: { general: 'Pyetje e përgjithshme', group: 'Rezervim për grup', event: 'Event ose festë', feedback: 'Mendim për shërbimin' },
      message: 'Mesazhi',
      submit: 'Dërgo në WhatsApp',
      success: 'WhatsApp u hap në një dritare të re. Nëse nuk u hap, kontrolloni bllokuesin e dritareve.',
      waIntro: 'Përshëndetje PICA IME! Mesazh nga faqja e internetit.',
    },
  },

  cart: {
    title: 'Shporta juaj',
    empty: 'Shporta është bosh',
    emptyText: 'Zgjidhni picën tuaj të preferuar nga menyja dhe ne kujdesemi për pjesën tjetër.',
    browse: 'Shiko menunë',
    subtotal: 'Nëntotali',
    delivery: 'Dërgesa',
    deliveryFree: 'Falas',
    total: 'Totali',
    remove: 'Hiq {name} nga shporta',
    clear: 'Boshatis shportën',
    clearConfirm: 'Të hiqen të gjithë artikujt nga shporta?',
    checkout: 'Vazhdo me porosinë',
    continueShopping: 'Vazhdo me blerjet',
    close: 'Mbyll shportën',
    freeDeliveryHint: 'Edhe {amount} për dërgesë falas',
    freeDeliveryReached: 'Keni dërgesë falas!',
    offerLabel: 'Ofertë',
    deliveryNote: 'Tarifa e dërgesës llogaritet për porositë me dërgesë. Marrja në lokal është falas.',
  },

  checkout: {
    eyebrow: 'Porosia',
    h1: 'Përfundoni porosinë',
    intro: 'Plotësoni të dhënat tuaja. Porosia dërgohet në WhatsApp dhe ne e konfirmojmë menjëherë. Pagesa bëhet në dorëzim.',
    details: 'Të dhënat tuaja',
    fullName: 'Emri dhe mbiemri',
    phone: 'Numri i telefonit',
    phoneHint: 'P.sh. 069 123 4567',
    method: 'Mënyra e marrjes',
    delivery: 'Dërgesë në adresë',
    deliveryText: '{min}–{max} min · {fee}',
    pickup: 'Marrje në lokal',
    pickupText: 'Gati për rreth 20 min · Falas',
    address: 'Adresa e dërgesës',
    addressHint: 'Rruga, numri, pallati, shkalla, kati',
    notes: 'Shënime (opsionale)',
    notesHint: 'P.sh. pa qepë, zile e prishur, zgjedhjet e ofertës…',
    summary: 'Përmbledhja e porosisë',
    submit: 'Dërgo porosinë në WhatsApp',
    whatsappNote: 'Do të hapet WhatsApp me mesazhin e porosisë. Porosia konsiderohet e dërguar vetëm pasi ta dërgoni mesazhin.',
    payment: 'Pagesa me para në dorë ose me kartë në dorëzim.',
    emptyTitle: 'Shporta juaj është bosh',
    emptyText: 'Shtoni disa produkte nga menyja përpara se të vazhdoni.',
    editCart: 'Ndrysho shportën',
    sent: 'WhatsApp u hap me porosinë tuaj. Pasi ta dërgoni mesazhin, do t’ju konfirmojmë kohën e dërgesës.',
    sentClear: 'Boshatis shportën',
    minimumNotMet: 'Porosia minimale për dërgesë është {amount}.',
    errors: {
      fullName: 'Ju lutemi shkruani emrin dhe mbiemrin (të paktën 3 shkronja).',
      phone: 'Ju lutemi shkruani një numër telefoni të vlefshëm.',
      address: 'Ju lutemi shkruani adresën e plotë të dërgesës.',
      notes: 'Shënimet nuk mund të kalojnë 500 karaktere.',
      message: 'Ju lutemi shkruani një mesazh (të paktën 10 karaktere).',
      summary: 'Ju lutemi korrigjoni fushat e shënuara.',
    },
  },

  whatsapp: {
    header: 'POROSI E RE – {restaurant}',
    customer: 'Klienti',
    name: 'Emri',
    phone: 'Telefoni',
    method: 'Mënyra',
    delivery: 'Dërgesë',
    pickup: 'Marrje në lokal',
    address: 'Adresa',
    items: 'Produktet',
    subtotal: 'Nëntotali',
    deliveryFee: 'Dërgesa',
    total: 'TOTALI',
    notes: 'Shënime',
    footer: 'Faleminderit! Ju lutemi konfirmoni porosinë.',
    free: 'Falas',
  },

  footer: {
    about: 'Piceri artizanale në Tiranë. Brumë 48 orësh, përbërës të zgjedhur dhe furrë me dru, me dërgesë dhe marrje në lokal.',
    explore: 'Eksploroni',
    contact: 'Kontakt',
    hours: 'Orari i punës',
    rights: 'Të gjitha të drejtat e rezervuara.',
    follow: 'Na ndiqni',
  },

  breadcrumbs: { home: 'Kreu' },

  notFound: {
    title: 'Faqja nuk u gjet',
    text: 'Faqja që kërkoni nuk ekziston ose është zhvendosur.',
    back: 'Kthehu në faqen kryesore',
  },
};

export default sq;
export type Dictionary = typeof sq;
