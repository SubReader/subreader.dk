// Guides: tidløse artikler ("evergreen") til søgninger om oplæste undertekster.
// Ingen datoer, priser, antal titler eller andet der skal opdateres løbende.
// Hver guide bliver til en side på /guide/<slug>/ (se gatsby-node.js). Oversigten er /guide/.

export type GuideSection = { heading: string; paragraphs: string[]; list?: string[] };
export type GuideFaq = { q: string; a: string };
export type Guide = {
  slug: string;
  title: string; // <h1> og sidetitel
  description: string; // meta description, ca. 150 tegn
  teaser: string; // tekst på oversigtssiden
  lead: string;
  sections: GuideSection[];
  faq: GuideFaq[];
  related: string[]; // slugs
};

export const guides: Guide[] = [
  {
    slug: "oplaeste-undertekster",
    title: "Oplæste undertekster: Sådan får du underteksterne læst højt",
    description:
      "Hvad er oplæste undertekster, og hvordan virker de? Læs hvordan SubReader læser underteksterne højt på film og serier – derhjemme, i skolen og i biografen.",
    teaser: "Hvad oplæsning af undertekster er, hvem det hjælper, og hvordan det virker i praksis.",
    lead:
      "Oplæste undertekster betyder, at underteksterne på en udenlandsk film eller serie bliver læst højt, mens du ser den. Du hører replikkerne på dansk i dine høretelefoner og kan følge med i handlingen uden at skulle læse teksten på skærmen.",
    sections: [
      {
        heading: "Hvad er oplæste undertekster?",
        paragraphs: [
          "Udenlandske film og serier vises i Danmark næsten altid med danske undertekster i stedet for dansk tale. Det fungerer for de fleste, men ikke for alle. Hvis du har svært ved at læse hurtigt nok, mister du tråden, og filmen bliver mere anstrengende end underholdende.",
          "Med oplæsning af undertekster bliver teksten læst op af en syntetisk stemme i samme øjeblik, som den vises på skærmen. Originalsproget kører videre i baggrunden, så du stadig hører skuespillernes stemmer, musik og lydeffekter.",
        ],
      },
      {
        heading: "Hvem har glæde af oplæsning?",
        paragraphs: ["Oplæste undertekster hjælper alle, der har svært ved at nå at læse underteksterne. Det gælder blandt andre:"],
        list: [
          "Ordblinde børn og voksne",
          "Personer med synshandicap eller nedsat syn",
          "Ældre, der synes, teksten forsvinder for hurtigt",
          "Børn, der ikke har lært at læse endnu, eller som læser langsomt",
          "Personer med andre læsevanskeligheder, fx efter en hjerneskade",
        ],
      },
      {
        heading: "Sådan virker det med SubReader",
        paragraphs: [
          "SubReader er en app til iPhone og Android. Du ser filmen på dit tv, din computer eller din tablet som normalt, og telefonen læser underteksterne op.",
          "Du søger filmen eller serien frem i appen og starter den på din streamingtjeneste. Appen lytter med i et par sekunder og finder selv ud af, hvor langt du er i filmen. Derefter følger oplæsningen automatisk med – også hvis du spoler eller holder pause.",
          "Når oplæsningen kører, kan du slukke telefonens skærm og lægge den fra dig. Brug høretelefoner, så forstyrrer du ikke dem, du ser film med.",
        ],
      },
      {
        heading: "Hvor kan man bruge oplæste undertekster?",
        paragraphs: [
          "Derhjemme virker SubReader med de store streamingtjenester som Netflix, Viaplay, Disney+, HBO Max og DR TV.",
          "I skolen kan elever få underteksterne læst op på undervisningsfilm fra fx Filmcentralen og MitCFU, når skolen har SubReader School.",
          "I mange danske biografer kan du få underteksterne læst op gratis. Du scanner en QR-kode ved salen, og så læser appen op, mens filmen kører.",
        ],
      },
      {
        heading: "Stemmerne",
        paragraphs: [
          "Stemmerne er lavet med talesyntese. Du kan vælge mellem flere kvindelige og mandlige stemmer og skifte, hvis du foretrækker en anden. Stemmerne bliver løbende forbedret i takt med teknologien.",
        ],
      },
    ],
    faq: [
      {
        q: "Er oplæste undertekster det samme som dansk tale (dubbing)?",
        a: "Nej. Ved dubbing er skuespillernes stemmer erstattet af danske skuespillere. Ved oplæste undertekster beholder du den originale lyd, og en syntetisk stemme læser underteksterne op ovenpå.",
      },
      {
        q: "Skal jeg have appen på det tv, jeg ser film på?",
        a: "Nej. SubReader skal kun være på din telefon eller iPad. Filmen ser du på det tv eller den skærm, du plejer.",
      },
      {
        q: "Kan andre høre oplæsningen?",
        a: "Kun hvis du vil. Med høretelefoner er det kun dig, der hører oplæsningen, så du kan se film sammen med andre uden at forstyrre.",
      },
    ],
    related: ["film-for-ordblinde", "streaming-med-danske-undertekster", "biograf-med-oplaeste-undertekster"],
  },
  {
    slug: "film-for-ordblinde",
    title: "Film og serier når man er ordblind",
    description:
      "Undertekster kan gøre udenlandske film svære at følge, når man er ordblind. Få gode råd og se, hvordan oplæste undertekster gør det lettere at følge med.",
    teaser: "Hvorfor undertekster er svære for ordblinde, og hvad der hjælper.",
    lead:
      "For mange ordblinde er undertekster det sværeste ved en udenlandsk film. Teksten forsvinder, før man har nået at læse den, og man bruger så meget energi på at læse, at man går glip af handlingen. Det kan der heldigvis gøres noget ved.",
    sections: [
      {
        heading: "Hvorfor er undertekster svære, når man er ordblind?",
        paragraphs: [
          "Ordblindhed – også kaldet dysleksi – gør det svært at omsætte bogstaver til lyd. Læsningen tager længere tid og kræver mere koncentration. Det anslås, at 5-8 procent af befolkningen er ordblinde.",
          "En undertekst står typisk kun på skærmen i få sekunder. Det er kort tid, hvis hvert ord kræver en indsats, og samtidig skal man følge med i billederne. Resultatet er ofte, at man enten læser og ikke ser, eller ser og ikke forstår.",
          "Mange ordblinde vælger derfor udenlandske film fra og ser kun danske film eller tegnefilm med dansk tale. Det begrænser udvalget – både derhjemme, i skolen og i biografen.",
        ],
      },
      {
        heading: "Gode råd til at se film med undertekster",
        paragraphs: ["Der er flere ting, der kan gøre det lettere:"],
        list: [
          "Vælg dansk tale, når det findes. Mange børnefilm og nogle serier har det.",
          "Se film, du kender handlingen i, så du ikke er afhængig af hver replik.",
          "Sæt underteksterne i en større skrift, hvis streamingtjenesten giver mulighed for det.",
          "Få underteksterne læst op, så du kan bruge øjnene på filmen i stedet for teksten.",
        ],
      },
      {
        heading: "Oplæste undertekster som hjælpemiddel",
        paragraphs: [
          "Med en app som SubReader bliver de danske undertekster læst højt i dine høretelefoner i samme øjeblik, de vises. Du hører den originale lyd fra filmen og den danske oplæsning på samme tid.",
          "Det betyder, at du kan se de samme film og serier som alle andre og tale med om dem bagefter. Du skal ikke bede nogen om at læse op for dig, og ingen behøver at vide, at du bruger et hjælpemiddel.",
        ],
      },
      {
        heading: "Ordblinde børn og unge",
        paragraphs: [
          "For børn kan undertekster være en ekstra barriere, fordi de læser langsommere end voksne. Når underteksterne bliver læst op, kan barnet se de samme film som klassekammeraterne og følge med i undervisningsfilm i skolen.",
          "Mange skoler og kommuner har SubReader School, så elever kan få oplæst undertekster i undervisningen. Spørg skolen eller ordblindelæreren, om den er tilgængelig.",
        ],
      },
    ],
    faq: [
      {
        q: "Er SubReader et godkendt hjælpemiddel?",
        a: "SubReader er lavet som et hjælpemiddel til ordblinde og bruges i mange skoler. Om du kan få tilskud, afhænger af din kommune og din situation – spørg din kommune eller din ordblindevejleder.",
      },
      {
        q: "Kan hele familien bruge samme abonnement?",
        a: "Ja. Et SubReader Plus-abonnement kan bruges af op til 5 familiemedlemmer på hver deres enhed.",
      },
      {
        q: "Virker det også på tegnefilm og serier?",
        a: "Ja. Oplæsningen virker på film og serier med danske undertekster, uanset genre.",
      },
    ],
    related: ["oplaeste-undertekster", "boern-og-undertekster", "streaming-med-danske-undertekster"],
  },
  {
    slug: "undertekster-svagsynede-aeldre",
    title: "Undertekster når synet svigter – for svagsynede og ældre",
    description:
      "Er underteksterne for små eller for hurtige? Se gode råd til svagsynede og ældre, og hvordan oplæste undertekster gør det muligt at følge med igen.",
    teaser: "Når teksten er for lille eller for hurtig: råd til svagsynede og ældre seere.",
    lead:
      "Med alderen eller ved nedsat syn kan undertekster blive svære at læse. Teksten er for lille, kontrasten for svag, eller replikkerne skifter, før man har nået at læse dem. Det behøver ikke betyde farvel til udenlandske film og serier.",
    sections: [
      {
        heading: "Hvorfor bliver undertekster sværere at læse?",
        paragraphs: [
          "Undertekster er lavet til at blive læst hurtigt af seere med normalt syn. Ved grå stær, nethindesygdomme, synsfeltudfald eller blot almindelig aldersbetinget synsnedsættelse kan det være svært at nå det.",
          "Skærmens størrelse og afstanden til den spiller også ind. På en tablet eller en lille skærm i et køkken bliver teksten hurtigt for lille.",
        ],
      },
      {
        heading: "Det kan du selv justere",
        paragraphs: ["Prøv først at gøre underteksterne lettere at se:"],
        list: [
          "Gør teksten større i streamingtjenestens indstillinger for undertekster.",
          "Vælg en baggrund bag teksten, så kontrasten bliver bedre.",
          "Sid tættere på skærmen, eller brug en større skærm.",
          "Sørg for, at der ikke er genskin fra vinduer eller lamper på skærmen.",
        ],
      },
      {
        heading: "Når det ikke er nok: få teksten læst op",
        paragraphs: [
          "Hvis det stadig er for svært, kan du få underteksterne læst højt. Med SubReader på din telefon hører du de danske undertekster i høretelefonerne, mens filmen kører med original lyd.",
          "Du behøver ikke kunne se telefonens skærm, mens filmen kører. Når appen har fundet filmen og fulgt med i et par sekunder, kan telefonen ligge i lommen eller på bordet.",
        ],
      },
      {
        heading: "Hjælp til at komme i gang",
        paragraphs: [
          "Det kan være en god idé at få et familiemedlem til at hjælpe med at hente appen og finde den første film. Når det er gjort én gang, er det de samme få trin hver gang.",
          "Du er også velkommen til at ringe eller sende en SMS til os, hvis du har brug for hjælp.",
        ],
      },
    ],
    faq: [
      {
        q: "Skal jeg kunne se telefonen for at bruge SubReader?",
        a: "Kun når du vælger filmen. Når oplæsningen er startet, kan du slukke skærmen og lægge telefonen fra dig.",
      },
      {
        q: "Kan jeg bruge mine almindelige høretelefoner eller høreapparat?",
        a: "Ja, oplæsningen kommer ud samme sted som anden lyd fra telefonen – i høretelefoner med ledning, trådløse høretelefoner eller høreapparater, der kan forbindes til telefonen.",
      },
    ],
    related: ["oplaeste-undertekster", "streaming-med-danske-undertekster", "biograf-med-oplaeste-undertekster"],
  },
  {
    slug: "streaming-med-danske-undertekster",
    title: "Streaming med danske undertekster – og sådan får du dem læst op",
    description:
      "Netflix, Viaplay, Disney+, HBO Max og DR TV har danske undertekster på udenlandske film og serier. Se hvordan du slår dem til og får dem læst højt.",
    teaser: "Danske undertekster på Netflix, Viaplay, Disney+, HBO Max og DR TV – og oplæsning.",
    lead:
      "De store streamingtjenester i Danmark har danske undertekster på de fleste udenlandske film og serier. Her kan du se, hvordan du finder dem, og hvordan du får dem læst højt, hvis du har svært ved at læse med.",
    sections: [
      {
        heading: "Hvilke streamingtjenester har danske undertekster?",
        paragraphs: [
          "Netflix, Viaplay, Disney+, HBO Max, TV 2 Play og DR TV har alle danske undertekster på størstedelen af deres udenlandske indhold. Udvalget skifter løbende, og enkelte titler – fx nogle dokumentarer, livesport og ældre film – kan mangle danske undertekster.",
          "Danske film og serier har ofte kun undertekster for hørehæmmede, hvis de har undertekster.",
        ],
      },
      {
        heading: "Sådan slår du danske undertekster til",
        paragraphs: [
          "På de fleste tjenester finder du underteksterne via et ikon med en taleboble eller teksten \"Lyd og undertekster\", mens filmen afspilles. Vælg Dansk under undertekster.",
          "Står der både \"Dansk\" og \"Dansk (CC)\" eller \"Dansk for hørehæmmede\", er den sidste en udgave med lydbeskrivelser som [musik] og [døren smækker]. Den almindelige danske udgave er som regel nemmest at følge.",
          "De fleste tjenester husker dit valg, så du ikke skal vælge dansk hver gang.",
        ],
      },
      {
        heading: "Få underteksterne læst op",
        paragraphs: [
          "Har du svært ved at nå at læse underteksterne, kan SubReader læse dem højt for dig. Appen virker på tværs af streamingtjenesterne, så du søger filmen frem i appen uanset hvor du ser den.",
          "Du starter filmen på dit tv eller din computer som normalt. Appen lytter med et øjeblik og læser derefter de danske undertekster op i takt med filmen.",
        ],
        list: [
          "Hent SubReader på din telefon og opret en bruger.",
          "Søg filmen eller serien frem i appen.",
          "Start filmen på din streamingtjeneste.",
          "Lad appen lytte med – så går oplæsningen i gang.",
        ],
      },
    ],
    faq: [
      {
        q: "Skal jeg logge ind på min streamingtjeneste i SubReader?",
        a: "Nej. Du bruger dit eget abonnement hos streamingtjenesten som normalt. SubReader skal kun bruge lyden fra filmen til at finde ud af, hvor langt du er.",
      },
      {
        q: "Hvad hvis en film ikke har danske undertekster?",
        a: "Så kan SubReader ikke læse den op, da oplæsningen bygger på de danske undertekster. Skriv gerne til os, hvis du mangler en bestemt titel.",
      },
      {
        q: "Virker det på smart-tv, Apple TV og Chromecast?",
        a: "Ja. Filmen kan afspilles på den enhed, du plejer. SubReader kører på din telefon eller iPad ved siden af.",
      },
    ],
    related: ["oplaeste-undertekster", "film-for-ordblinde", "undertekster-svagsynede-aeldre"],
  },
  {
    slug: "biograf-med-oplaeste-undertekster",
    title: "Biograf med oplæste undertekster",
    description:
      "I mange danske biografer kan du få underteksterne læst op gratis med SubReader. Se hvordan det virker, og hvad du skal have med.",
    teaser: "Sådan får du underteksterne læst op i biografen – gratis.",
    lead:
      "En stor film på det store lærred skal ikke gå tabt, fordi underteksterne er svære at læse. I mange danske biografer kan du få underteksterne læst op i dine høretelefoner – og det er gratis.",
    sections: [
      {
        heading: "Sådan virker det",
        paragraphs: [
          "Biografer med SubReader har et lille system, der fortæller appen, præcis hvor langt filmen er. Ved salen hænger en QR-kode, som du scanner med appen, inden du sætter dig.",
          "Når filmen starter, læser appen de danske undertekster op i dine høretelefoner, helt i takt med filmen.",
        ],
        list: [
          "Hent SubReader og opret en gratis bruger, gerne inden du tager hjemmefra.",
          "Scan QR-koden ved salen med appen.",
          "Sæt høretelefonerne i, og nyd filmen.",
        ],
      },
      {
        heading: "Det skal du have med",
        paragraphs: [
          "Du skal have din telefon eller iPad med appen og et par høretelefoner. Telefonen skal have internet – enten mobildata eller biografens wifi. Oplæsningen bruger meget lidt data.",
          "Du behøver ikke et abonnement for at bruge SubReader i biografen. En gratis bruger er nok.",
        ],
      },
      {
        heading: "Hvilke biografer har SubReader?",
        paragraphs: [
          "I appen finder du et kort over de biografer, der har SubReader. Er du i tvivl, så spørg i billetsalget, om de tilbyder oplæste undertekster.",
          "Har din lokale biograf det ikke, så spørg dem. Mange biografer har fået SubReader, fordi deres gæster har efterspurgt det.",
        ],
      },
      {
        heading: "Til biografer",
        paragraphs: [
          "Driver du en biograf og vil gøre den ordblindevenlig? Læs mere på vores side for biografer, eller kontakt os.",
        ],
      },
    ],
    faq: [
      {
        q: "Koster det noget at bruge SubReader i biografen?",
        a: "Nej, det er gratis. Du skal blot have en bruger i appen.",
      },
      {
        q: "Forstyrrer jeg andre i salen?",
        a: "Nej. Oplæsningen kommer kun i dine høretelefoner, og telefonens skærm kan være slukket under filmen.",
      },
      {
        q: "Virker det på alle film?",
        a: "Det virker på film med danske undertekster i biografer, der har SubReader installeret i salen.",
      },
    ],
    related: ["oplaeste-undertekster", "film-for-ordblinde", "boern-og-undertekster"],
  },
  {
    slug: "boern-og-undertekster",
    title: "Når børn ikke kan læse undertekster endnu",
    description:
      "Mange børn kan ikke nå at læse undertekster. Se hvornår de typisk kan følge med, og hvordan oplæste undertekster åbner for flere film og serier.",
    teaser: "Hvornår børn kan følge med i undertekster – og hvad du kan gøre indtil da.",
    lead:
      "Mange børnefilm har dansk tale, men så snart børnene vil se det samme som de større søskende eller kammeraterne, kommer underteksterne. For et barn, der lige er begyndt at læse, går det for hurtigt.",
    sections: [
      {
        heading: "Hvornår kan børn læse undertekster?",
        paragraphs: [
          "Det er meget forskelligt. Nogle børn kan følge med i undertekster i 2.-3. klasse, mens andre først kan det flere år senere. Undertekster kræver, at man læser hurtigt og sikkert, og samtidig skal man følge med i billederne.",
          "Har barnet læsevanskeligheder eller er ordblind, kan det tage længere tid – og for nogle bliver undertekster aldrig lette.",
        ],
      },
      {
        heading: "Hvad kan man gøre indtil da?",
        paragraphs: ["Der er flere muligheder:"],
        list: [
          "Vælg film og serier med dansk tale, når de findes.",
          "Læs underteksterne højt for barnet – det virker, men er hårdt i længden.",
          "Få underteksterne læst op af en app, så barnet kan se filmen selv.",
        ],
      },
      {
        heading: "Oplæste undertekster til børn",
        paragraphs: [
          "Med SubReader bliver de danske undertekster læst op i barnets høretelefoner, mens filmen kører. Barnet kan se de samme film og serier som andre og selv vælge, hvad det vil se.",
          "Mange børn oplever, at det giver lyst til at se flere udenlandske film, og at de lærer mere engelsk, fordi de hører originalsproget samtidig med den danske oplæsning.",
        ],
      },
      {
        heading: "I skolen",
        paragraphs: [
          "I undervisningen bruges ofte film med undertekster. Har skolen SubReader School, kan eleverne få underteksterne læst op på undervisningsfilm. Spørg skolen, om den er tilgængelig.",
        ],
      },
    ],
    faq: [
      {
        q: "Er der en aldersgrænse for at bruge SubReader?",
        a: "Nej, men en voksen skal hjælpe med at oprette brugeren og eventuelt abonnementet.",
      },
      {
        q: "Kan barnet bruge familiens abonnement?",
        a: "Ja. Et SubReader Plus-abonnement kan bruges af op til 5 familiemedlemmer på hver deres enhed.",
      },
    ],
    related: ["film-for-ordblinde", "oplaeste-undertekster", "biograf-med-oplaeste-undertekster"],
  },
];

export const guideBySlug = (slug: string): Guide | undefined => guides.find((g) => g.slug === slug);
