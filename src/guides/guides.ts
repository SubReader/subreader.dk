// Guides: tidløse artikler ("evergreen") til søgninger om oplæste undertekster.
// Ingen datoer, priser, antal titler eller andet der skal opdateres løbende.
// Hver guide bliver til en side på /guide/<slug>/ (se gatsby-node.js). Oversigten er /guide/.

export type GuideSection = { heading: string; paragraphs: string[]; list?: string[] };
export type GuideFaq = { q: string; a: string };
export type Guide = {
  slug: string;
  title: string; // <h1> og sidetitel
  seoTitle?: string; // kortere titel til Google (højst ca. 50 tegn), når title er lang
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
    seoTitle: "Oplæste undertekster – sådan virker det",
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
    seoTitle: "Undertekster for svagsynede og ældre",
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
    seoTitle: "Streaming med danske undertekster læst op",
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
    related: ["gratis-oplaesning-i-biografen", "oplaeste-undertekster", "film-for-ordblinde"],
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
  {
    slug: "undertekster-disney-plus",
    title: "Undertekster på Disney+ – og sådan får du dem læst op",
    seoTitle: "Undertekster på Disney+ læst op",
    description:
      "Sådan slår du danske undertekster til på Disney+, og sådan får du dem læst højt med SubReader – til børn, ordblinde og alle, der har svært ved at nå at læse.",
    teaser: "Slå danske undertekster til på Disney+ – og få dem læst højt, mens du ser.",
    lead:
      "Disney+ har mange film og serier med danske undertekster – fra Marvel og Star Wars til dokumentarer og serier for voksne. Her kan du se, hvordan du slår underteksterne til, og hvordan du får dem læst op, hvis du ikke kan nå at læse dem.",
    sections: [
      {
        heading: "Sådan slår du danske undertekster til på Disney+",
        paragraphs: [
          "Start filmen eller serien, og find ikonet for lyd og undertekster i afspilleren – på de fleste enheder ligner det en lille firkant eller en taleboble øverst eller nederst på skærmen.",
          "Vælg Dansk under Undertekster. Disney+ husker normalt dit valg, så næste afsnit også starter med danske undertekster.",
        ],
        list: [
          "På tv: Tryk op eller ned på fjernbetjeningen, mens filmen kører, og vælg ikonet for lyd og undertekster.",
          "På computer: Før musen hen over billedet, og klik på ikonet øverst til højre.",
          "På telefon og tablet: Tryk på skærmen, og vælg ikonet øverst til højre.",
        ],
      },
      {
        heading: "Dansk tale eller undertekster?",
        paragraphs: [
          "Mange af Disneys og Pixars tegnefilm har dansk tale, og så er der ingen undertekster at læse. Men de fleste realfilm, Marvel-film, Star Wars-serier og dokumentarer har kun originalsproget med danske undertekster.",
          "Det er her, mange børn, ordblinde og svagsynede falder fra, fordi teksten forsvinder, før man har nået at læse den.",
        ],
      },
      {
        heading: "Få underteksterne på Disney+ læst op",
        paragraphs: [
          "Med SubReader bliver de danske undertekster læst højt i dine høretelefoner, mens filmen kører på Disney+. Du ser filmen på dit tv, din computer eller din tablet som normalt – SubReader er på din telefon eller iPad.",
          "Du søger filmen frem i appen og starter den på Disney+. Appen lytter med i et par sekunder og finder selv ud af, hvor langt du er i filmen. Derefter følger oplæsningen med automatisk – også hvis du spoler eller holder pause.",
          "Oplæsning på Disney+ kræver et SubReader Plus-abonnement. Nye brugere får altid en gratis prøveperiode uden binding.",
        ],
      },
    ],
    faq: [
      {
        q: "Skal SubReader installeres på mit tv?",
        a: "Nej. SubReader skal kun være på din telefon eller iPad. Filmen ser du på Disney+ på den skærm, du plejer.",
      },
      {
        q: "Virker oplæsningen på alle film på Disney+?",
        a: "Oplæsningen virker på film og serier, der har danske undertekster. Har en film kun dansk tale, er der ingen undertekster at læse op.",
      },
      {
        q: "Kan flere i familien bruge det?",
        a: "Ja. Et SubReader Plus-abonnement kan bruges af op til 5 familiemedlemmer på hver deres enhed.",
      },
    ],
    related: ["boern-og-undertekster", "streaming-med-danske-undertekster", "oplaeste-undertekster"],
  },
  {
    slug: "undertekster-netflix",
    title: "Undertekster på Netflix – slå dem til, gør dem større og få dem læst op",
    seoTitle: "Undertekster på Netflix læst op",
    description:
      "Sådan slår du danske undertekster til på Netflix, gør teksten større og får underteksterne læst højt med SubReader – til ordblinde, børn og svagsynede.",
    teaser: "Slå danske undertekster til på Netflix, gør dem større – og få dem læst højt.",
    lead:
      "Netflix har danske undertekster på langt de fleste udenlandske film og serier. Her kan du se, hvordan du slår dem til, hvordan du gør teksten lettere at læse, og hvordan du får den læst op, hvis den forsvinder for hurtigt.",
    sections: [
      {
        heading: "Sådan slår du danske undertekster til på Netflix",
        paragraphs: [
          "Start filmen eller afsnittet, og åbn menuen for lyd og undertekster i afspilleren. Den ligner en lille taleboble. Vælg Dansk under Undertekster.",
          "Netflix husker dit valg for den profil, du bruger, så næste afsnit normalt også starter med danske undertekster.",
        ],
        list: [
          "På tv: Tryk op eller ned på fjernbetjeningen, mens filmen kører, og vælg taleboblen.",
          "På computer: Før musen hen over billedet, og klik på taleboblen nederst til højre.",
          "På telefon og tablet: Tryk på skærmen, og vælg Lyd og undertekster.",
        ],
      },
      {
        heading: "Gør underteksterne større og lettere at læse",
        paragraphs: [
          "Netflix lader dig ændre skriftstørrelse, farve og baggrund på underteksterne. Det gøres på netflix.com: Log ind, vælg din profil under Konto, og find Udseende af undertekster. Ændringen gælder for profilen på alle dine enheder.",
          "En større skrift med mørk baggrund er lettere at læse for mange – men teksten står stadig kun på skærmen i få sekunder.",
        ],
      },
      {
        heading: "Hvorfor står der ingen danske undertekster?",
        paragraphs: [
          "Nogle titler har kun dansk tale, og så er der ingen undertekster. Andre har kun undertekster for hørehæmmede, som også beskriver lyde. Hvis Dansk slet ikke står på listen, har titlen ikke danske undertekster i Danmark.",
        ],
      },
      {
        heading: "Få underteksterne på Netflix læst op",
        paragraphs: [
          "Med SubReader bliver de danske undertekster læst højt i dine høretelefoner, mens filmen kører på Netflix. Du ser filmen på dit tv, din computer eller din tablet som normalt – SubReader er på din telefon eller iPad.",
          "Du søger filmen frem i appen og starter den på Netflix. Appen lytter med i et par sekunder og finder selv ud af, hvor langt du er. Derefter følger oplæsningen med automatisk – også hvis du spoler eller holder pause.",
          "Oplæsning på Netflix kræver et SubReader Plus-abonnement. Nye brugere får altid en gratis prøveperiode uden binding.",
        ],
      },
    ],
    faq: [
      {
        q: "Skal SubReader installeres på mit tv?",
        a: "Nej. SubReader skal kun være på din telefon eller iPad. Netflix ser du på den skærm, du plejer.",
      },
      {
        q: "Kan andre i stuen høre oplæsningen?",
        a: "Nej, ikke hvis du bruger høretelefoner. Så kan resten af familien se filmen med den originale lyd, mens du får teksten læst op.",
      },
      {
        q: "Virker det også på serier?",
        a: "Ja. Oplæsningen virker på både film og serier på Netflix, der har danske undertekster.",
      },
    ],
    related: ["streaming-med-danske-undertekster", "film-for-ordblinde", "oplaeste-undertekster"],
  },
  {
    slug: "undertekster-hbo-max",
    title: "Undertekster på HBO Max – og sådan får du dem læst op",
    seoTitle: "Undertekster på HBO Max læst op",
    description:
      "Sådan slår du danske undertekster til på HBO Max, ændrer udseendet og får underteksterne læst højt med SubReader, mens du ser.",
    teaser: "Slå danske undertekster til på HBO Max – og få dem læst højt, mens du ser.",
    lead:
      "HBO Max har store serier og film, der næsten alle er på engelsk med danske undertekster. Her kan du se, hvordan du slår underteksterne til, og hvordan du får dem læst op, så du kan følge med uden at læse.",
    sections: [
      {
        heading: "Sådan slår du danske undertekster til på HBO Max",
        paragraphs: [
          "Start filmen eller afsnittet, og åbn menuen for lyd og undertekster i afspilleren – det er ofte en taleboble eller et lille tekstikon. Vælg Dansk under Undertekster.",
          "HBO Max husker normalt dit valg for profilen, så næste afsnit starter med de samme undertekster.",
        ],
        list: [
          "På tv: Tryk op eller ned på fjernbetjeningen, mens filmen kører, og vælg ikonet for lyd og undertekster.",
          "På computer: Før musen hen over billedet, og klik på ikonet nederst til højre.",
          "På telefon og tablet: Tryk på skærmen, og vælg ikonet for lyd og undertekster.",
        ],
      },
      {
        heading: "Ændr størrelse og udseende",
        paragraphs: [
          "I menuen for undertekster kan du på de fleste enheder også ændre tekstens størrelse og baggrund. Det gør det lettere at læse – men tempoet er det samme, og i dialogtunge serier skifter teksten hurtigt.",
        ],
      },
      {
        heading: "Få underteksterne på HBO Max læst op",
        paragraphs: [
          "Med SubReader bliver de danske undertekster læst højt i dine høretelefoner, mens du ser HBO Max på dit tv, din computer eller din tablet. SubReader er på din telefon eller iPad.",
          "Du søger titlen frem i appen og starter den på HBO Max. Appen lytter med i et par sekunder og finder selv ud af, hvor langt du er. Derefter følger oplæsningen med automatisk – også hvis du spoler eller holder pause.",
          "Oplæsning på HBO Max kræver et SubReader Plus-abonnement. Nye brugere får altid en gratis prøveperiode uden binding.",
        ],
      },
    ],
    faq: [
      {
        q: "Skal SubReader installeres på mit tv?",
        a: "Nej. SubReader skal kun være på din telefon eller iPad. HBO Max ser du på den skærm, du plejer.",
      },
      {
        q: "Virker oplæsningen på alle titler på HBO Max?",
        a: "Oplæsningen virker på film og serier, der har danske undertekster. Har en titel kun dansk tale, er der ingen undertekster at læse op.",
      },
      {
        q: "Kan jeg bruge det til lange serier?",
        a: "Ja. SubReader følger med afsnit for afsnit, så du kan se hele sæsoner med oplæste undertekster.",
      },
    ],
    related: ["streaming-med-danske-undertekster", "undertekster-svagsynede-aeldre", "oplaeste-undertekster"],
  },
  {
    slug: "undertekster-viaplay",
    title: "Undertekster på Viaplay – og sådan får du dem læst op",
    seoTitle: "Undertekster på Viaplay læst op",
    description:
      "Sådan slår du danske undertekster til på Viaplay – også på film og serier fra TV3 – og får dem læst højt med SubReader, mens du ser.",
    teaser: "Slå danske undertekster til på Viaplay – og få dem læst højt, mens du ser.",
    lead:
      "På Viaplay finder du film, serier og programmer fra TV3-kanalerne. De udenlandske titler har som regel danske undertekster. Her kan du se, hvordan du slår dem til, og hvordan du får dem læst op.",
    sections: [
      {
        heading: "Sådan slår du danske undertekster til på Viaplay",
        paragraphs: [
          "Start filmen eller afsnittet, og åbn menuen for lyd og undertekster i afspilleren – den ligner ofte en taleboble. Vælg Dansk under Undertekster.",
        ],
        list: [
          "På tv: Tryk på fjernbetjeningen, mens filmen kører, og vælg ikonet for lyd og undertekster.",
          "På computer: Før musen hen over billedet, og klik på ikonet i afspilleren.",
          "På telefon og tablet: Tryk på skærmen, og vælg ikonet for lyd og undertekster.",
        ],
      },
      {
        heading: "Film og serier fra TV3",
        paragraphs: [
          "Mange programmer, der sendes på TV3, kan også streames på Viaplay. Ser du dem på Viaplay, slår du underteksterne til i afspilleren på samme måde som ved film.",
        ],
      },
      {
        heading: "Få underteksterne på Viaplay læst op",
        paragraphs: [
          "Med SubReader bliver de danske undertekster læst højt i dine høretelefoner, mens filmen kører på Viaplay. Du ser filmen på dit tv, din computer eller din tablet som normalt – SubReader er på din telefon eller iPad.",
          "Du søger filmen frem i appen og starter den på Viaplay. Appen lytter med i et par sekunder og finder selv ud af, hvor langt du er. Derefter følger oplæsningen med automatisk – også hvis du spoler eller holder pause.",
          "Oplæsning på Viaplay kræver et SubReader Plus-abonnement. Nye brugere får altid en gratis prøveperiode uden binding.",
        ],
      },
    ],
    faq: [
      {
        q: "Skal SubReader installeres på mit tv?",
        a: "Nej. SubReader skal kun være på din telefon eller iPad. Viaplay ser du på den skærm, du plejer.",
      },
      {
        q: "Virker det på livesport?",
        a: "Nej. SubReader læser undertekster op på film og serier. Livesport og direkte programmer har ikke undertekster, appen kan følge.",
      },
      {
        q: "Virker oplæsningen på alle film på Viaplay?",
        a: "Oplæsningen virker på film og serier, der har danske undertekster. Har en titel kun dansk tale, er der ingen undertekster at læse op.",
      },
    ],
    related: ["undertekster-paa-tv", "streaming-med-danske-undertekster", "oplaeste-undertekster"],
  },
  {
    slug: "undertekster-paa-tv",
    title: "Sådan får du undertekster på tv – TV3, Viaplay og streaming",
    seoTitle: "Undertekster på tv: TV3, Viaplay og streaming",
    description:
      "Hvordan får man undertekster på tv? Se hvordan du slår danske undertekster til på TV3, Viaplay og andre streamingtjenester – og får dem læst højt med SubReader.",
    teaser: "Slå undertekster til på tv, TV3 og Viaplay – og få dem læst op.",
    lead:
      "Undertekster slås til forskellige steder, alt efter om du ser almindeligt tv eller streamer. Her er en enkel gennemgang – og en løsning, hvis du har svært ved at nå at læse teksten.",
    sections: [
      {
        heading: "Undertekster på almindeligt tv",
        paragraphs: [
          "Udenlandske programmer på de danske kanaler sendes normalt med danske undertekster, som står direkte i billedet. Dem behøver du ikke slå til.",
          "Nogle kanaler sender også undertekster til danske programmer for døve og hørehæmmede. De slås til i tv'ets eller tv-boksens menu – ofte under Undertekster, Tekst-tv eller tasten SUB/TXT på fjernbetjeningen. Hvor præcis det står, afhænger af dit tv og din tv-udbyder.",
        ],
      },
      {
        heading: "Undertekster på TV3 og Viaplay",
        paragraphs: [
          "Mange af TV3's programmer og serier kan også ses på Viaplay. Når du streamer på Viaplay, slår du underteksterne til i afspilleren:",
        ],
        list: [
          "Start programmet eller filmen.",
          "Find ikonet for lyd og undertekster (ofte en taleboble) i afspilleren.",
          "Vælg Dansk under Undertekster.",
        ],
      },
      {
        heading: "Undertekster på Netflix, HBO Max og Disney+",
        paragraphs: [
          "Det foregår på næsten samme måde hos de andre streamingtjenester: Start filmen, åbn menuen for lyd og undertekster i afspilleren, og vælg Dansk. Tjenesterne husker som regel dit valg til næste gang.",
        ],
      },
      {
        heading: "Når teksten går for hurtigt: få den læst op",
        paragraphs: [
          "Har du svært ved at nå at læse underteksterne – fordi du er ordblind, ser dårligt eller bare synes, teksten forsvinder for hurtigt – kan du få dem læst højt med SubReader.",
          "SubReader er en app til iPhone og Android. Du ser filmen eller serien på Viaplay, Netflix, Disney+ eller HBO Max på dit tv som normalt, og telefonen læser de danske undertekster op i dine høretelefoner. Oplæsningen følger automatisk med, også hvis du spoler eller holder pause.",
        ],
      },
    ],
    faq: [
      {
        q: "Hvorfor kan jeg ikke finde underteksterne?",
        a: "Ikke alle programmer har undertekster på alle sprog. Tjek menuen for lyd og undertekster i afspilleren – står Dansk ikke på listen, har programmet ikke danske undertekster.",
      },
      {
        q: "Kan SubReader læse undertekster op på Viaplay?",
        a: "Ja. Med SubReader Plus kan du få oplæst de danske undertekster på film og serier på Viaplay, Netflix, Disney+ og HBO Max.",
      },
      {
        q: "Skal appen være på mit tv?",
        a: "Nej. SubReader skal kun være på din telefon eller iPad. Filmen ser du på det tv, du plejer.",
      },
    ],
    related: ["streaming-med-danske-undertekster", "undertekster-svagsynede-aeldre", "oplaeste-undertekster"],
  },
  {
    slug: "app-til-ordblinde",
    title: "App til ordblinde: få undertekster læst højt",
    description:
      "Leder du efter en app til ordblinde? SubReader læser underteksterne højt på film og serier – derhjemme, i skolen og i biografen. Se hvordan det virker.",
    teaser: "En app, der læser underteksterne op på film og serier – for ordblinde børn og voksne.",
    lead:
      "Der findes mange gode apps til ordblinde – til at læse tekster, skrive og lave lektier. Men film og serier med undertekster bliver ofte glemt. SubReader er lavet til netop det: at læse underteksterne højt, så du kan følge med som alle andre.",
    sections: [
      {
        heading: "Hvad kan SubReader?",
        paragraphs: [
          "SubReader læser de danske undertekster højt i dine høretelefoner, mens du ser en udenlandsk film eller serie. Du hører den originale lyd og den danske oplæsning på samme tid og kan bruge øjnene på filmen i stedet for teksten.",
        ],
        list: [
          "Virker med Netflix, Viaplay, Disney+, HBO Max og DR TV",
          "Gratis i mange danske biografer",
          "I skolen med SubReader School på undervisningsfilm fra MitCFU og Filmcentralen",
          "Flere stemmer at vælge imellem",
        ],
      },
      {
        heading: "Sådan virker det",
        paragraphs: [
          "Du henter SubReader på App Store eller Google Play og opretter en bruger. Derefter søger du filmen eller serien frem i appen og starter den på din streamingtjeneste.",
          "Appen lytter med i et par sekunder og finder selv ud af, hvor langt du er i filmen. Så følger oplæsningen med automatisk – også hvis du spoler eller holder pause. Du kan slukke telefonens skærm og lægge den fra dig.",
        ],
      },
      {
        heading: "Til børn, unge og voksne",
        paragraphs: [
          "Det anslås, at 5-8 procent af befolkningen er ordblinde. For mange er undertekster det sværeste ved en udenlandsk film, fordi teksten forsvinder, før man har nået at læse den.",
          "Med oplæste undertekster kan ordblinde børn se de samme film som klassekammeraterne, og voksne kan se de nyeste serier og tale med om dem bagefter – uden at nogen behøver at vide, at de bruger et hjælpemiddel.",
        ],
      },
      {
        heading: "Andre hjælpemidler til ordblinde",
        paragraphs: [
          "SubReader er ét værktøj blandt mange. Der findes også programmer, der læser tekst op på computeren, læselinealer og apps til skrivning. Nogle hjælpemidler støttes af kommuner og skoler, mens andre kan købes privat. En ordblindevejleder eller logopæd kan hjælpe med at finde de rigtige.",
        ],
      },
    ],
    faq: [
      {
        q: "Hvad koster SubReader?",
        a: "Oplæsning i biografen er gratis. Oplæsning på streamingtjenester kræver et SubReader Plus-abonnement, og nye brugere får altid en gratis prøveperiode uden binding.",
      },
      {
        q: "Virker SubReader på både iPhone og Android?",
        a: "Ja. SubReader kan hentes på App Store til iPhone og iPad og på Google Play til Android.",
      },
      {
        q: "Kan skolen få SubReader?",
        a: "Ja. Med SubReader School kan elever få underteksterne læst op på undervisningsfilm. Skolen kan kontakte Vitec MV, som står for licenser og opsætning.",
      },
    ],
    related: ["gratis-hjaelpemidler-til-ordblinde", "app-til-oplaesning-af-tekst", "oplaeste-undertekster"],
  },
  {
    slug: "app-til-oplaesning-af-tekst",
    title: "App til oplæsning af tekst – også gratis og til film",
    seoTitle: "Gratis app til oplæsning af tekst",
    description:
      "Find en app til oplæsning af tekst: de gratis funktioner i din telefon til sms, mails og hjemmesider – og SubReader, der læser underteksterne på film højt.",
    teaser: "De gratis oplæsningsfunktioner i telefonen – og hvordan du også får underteksterne på film læst højt.",
    lead:
      "Vil du have tekst læst højt på din telefon, er du måske tættere på målet, end du tror. Både iPhone og Android kan gratis læse tekst op. Men på én slags tekst kommer de til kort: underteksterne på film og serier. Her får du overblikket.",
    sections: [
      {
        heading: "Gratis oplæsning, der allerede er i din telefon",
        paragraphs: [
          "Du behøver ikke altid hente en ny app. Telefonen kan læse den tekst op, du har foran dig – fx en sms, en mail, en hjemmeside eller en artikel.",
        ],
        list: [
          "iPhone og iPad: Gå til Indstillinger › Tilgængelighed › Oplæst indhold, og slå Oplæs markering og Oplæs skærm til. Så kan du markere en tekst og vælge Oplæs, eller stryge ned fra toppen af skærmen med to fingre for at få hele skærmen læst op.",
          "Android: Under Hjælpefunktioner i indstillingerne findes en oplæsningsfunktion (Select to Speak), hvor du trykker på den tekst, du vil have læst højt. Navnet kan variere lidt fra telefon til telefon.",
          "Vælg dansk stemme: I begge systemer kan du vælge sprog og stemme, så teksten bliver læst op på dansk.",
        ],
      },
      {
        heading: "Hvorfor virker det ikke på film?",
        paragraphs: [
          "Telefonens oplæsning læser den tekst, der står på telefonens egen skærm. Når du ser en film på dit tv, står underteksterne på tv-skærmen – og de skifter hvert par sekunder. Derfor kan telefonens almindelige oplæsning ikke følge med i en film.",
        ],
      },
      {
        heading: "SubReader: oplæsning af undertekster på film og serier",
        paragraphs: [
          "SubReader er lavet til netop film og serier. Du starter filmen på dit tv eller i biografen, og SubReader læser de danske undertekster højt i dine høretelefoner – præcis når de bliver vist.",
          "Appen lytter med i et par sekunder og finder selv ud af, hvor langt du er i filmen. Spoler du eller holder pause, følger oplæsningen med. Du hører både den originale lyd og den danske oplæsning.",
        ],
        list: [
          "Virker med Netflix, Viaplay, Disney+, HBO Max og DR TV",
          "Gratis i mange danske biografer",
          "Flere danske stemmer at vælge imellem",
          "Til iPhone, iPad og Android",
        ],
      },
      {
        heading: "Hvem har glæde af oplæsning?",
        paragraphs: [
          "Oplæsning hjælper alle, der har svært ved at nå at læse – fx ordblinde, svagsynede, ældre, børn der lige er begyndt at læse, og folk der er ved at lære dansk. Mange bruger det også bare, fordi det er mere afslappende at lytte end at læse.",
        ],
      },
    ],
    faq: [
      {
        q: "Findes der en gratis app til oplæsning af tekst?",
        a: "Ja. iPhone og Android har gratis oplæsning indbygget, som kan læse sms'er, mails og hjemmesider højt. Du skal bare slå den til i telefonens indstillinger under tilgængelighed eller hjælpefunktioner.",
      },
      {
        q: "Kan en app læse undertekster op?",
        a: "Ja. SubReader læser de danske undertekster højt, mens du ser film og serier på streamingtjenester eller i biografen. Oplæsning i biografen er gratis, og nye brugere kan prøve oplæsning på streaming gratis i en prøveperiode uden binding.",
      },
      {
        q: "Kan oplæsningen være på dansk?",
        a: "Ja. Både telefonens indbyggede oplæsning og SubReader kan læse op med danske stemmer.",
      },
    ],
    related: ["app-til-ordblinde", "oplaeste-undertekster", "undertekster-svagsynede-aeldre"],
  },
  {
    slug: "gratis-oplaesning-i-biografen",
    title: "Gratis oplæste undertekster i biografen – til alle film",
    seoTitle: "Gratis oplæste undertekster i biografen",
    description:
      "I biografer med SubReader er oplæsning af underteksterne altid gratis – til alle film. Appen er gratis, brugeren er gratis, og du skal ikke have abonnement.",
    teaser: "I biografen er SubReader altid gratis: gratis app, gratis bruger og ingen abonnement – til alle film.",
    lead:
      "Mange tror, at oplæste undertekster koster noget. Men i biografen er det altid gratis. Du henter appen gratis, opretter en gratis bruger og får underteksterne læst op til alle film med danske undertekster – uden abonnement og uden at betale ekstra for billetten.",
    sections: [
      {
        heading: "Hvad er gratis?",
        paragraphs: [
          "Det hele. Biografen står for SubReader-systemet i salen, så det koster ikke noget for dig som gæst.",
        ],
        list: [
          "Appen er gratis at hente på App Store og Google Play",
          "Det er gratis at oprette en bruger",
          "Oplæsningen i biografen er gratis – hver gang og til alle film med danske undertekster",
          "Du skal ikke have et abonnement, og billetten koster det samme",
        ],
      },
      {
        heading: "Sådan kommer du i gang",
        paragraphs: [
          "Det tager et par minutter, og du kan sagtens gøre det hjemmefra, inden du tager i biografen.",
        ],
        list: [
          "Hent SubReader på App Store eller Google Play.",
          "Opret en gratis bruger i appen.",
          "Scan QR-koden ved salen med appen, når du kommer i biografen.",
          "Sæt høretelefonerne i – så læser appen underteksterne op, helt i takt med filmen.",
        ],
      },
      {
        heading: "Til alle film – også de nye",
        paragraphs: [
          "Oplæsningen virker på alle film med danske undertekster i de sale, hvor biografen har SubReader. Det gælder både de store premierer, familiefilm og de smalle film. Du skal ikke vælge filmen på forhånd eller bestille noget – du scanner bare koden og ser filmen.",
        ],
      },
      {
        heading: "Hvem er det til?",
        paragraphs: [
          "Oplæste undertekster er til alle, der har svært ved at nå at læse underteksterne: ordblinde, svagsynede, ældre, børn der lige er begyndt at læse, og folk der er ved at lære dansk. Oplæsningen kommer kun i dine egne høretelefoner, så ingen andre i salen hører den.",
        ],
      },
      {
        heading: "Hvilke biografer har SubReader?",
        paragraphs: [
          "I appen finder du et kort over de biografer, der har SubReader. Er du i tvivl, så spørg i billetsalget. Har din lokale biograf det ikke endnu, så spørg dem – mange biografer har fået SubReader, fordi deres gæster har efterspurgt det.",
        ],
      },
    ],
    faq: [
      {
        q: "Koster det noget at få underteksterne læst op i biografen?",
        a: "Nej. Oplæsning i biografer med SubReader er altid gratis. Appen og brugeren er også gratis, og du skal ikke have abonnement.",
      },
      {
        q: "Skal jeg betale ekstra for billetten?",
        a: "Nej. Du køber en helt almindelig billet. Oplæsningen koster ikke noget ekstra.",
      },
      {
        q: "Hvad skal jeg have med?",
        a: "Din telefon eller iPad med SubReader-appen og et par høretelefoner. Telefonen skal have internet, men oplæsningen bruger meget lidt data.",
      },
      {
        q: "Kan jeg også bruge SubReader derhjemme?",
        a: "Ja. Derhjemme virker SubReader med Netflix, Viaplay, Disney+, HBO Max og DR TV. Det kræver et SubReader Plus-abonnement, og nye brugere kan prøve det gratis i en prøveperiode uden binding.",
      },
    ],
    related: ["biograf-med-oplaeste-undertekster", "film-for-ordblinde", "app-til-oplaesning-af-tekst"],
  },
  {
    slug: "gratis-hjaelpemidler-til-ordblinde",
    title: "Gratis hjælpemidler til ordblinde – på telefon, computer og til film",
    seoTitle: "Gratis hjælpemidler til ordblinde",
    description:
      "Overblik over gratis hjælpemidler til ordblinde: oplæsning og diktering i telefonen og på computeren, lydbøger og oplæste undertekster på film.",
    teaser: "De gratis værktøjer, der læser op, skriver for dig og gør film og bøger lettere – samlet ét sted.",
    lead:
      "Mange hjælpemidler til ordblinde koster ingenting. Nogle er allerede gemt i din telefon og computer, andre kan du få gennem biblioteket, skolen eller uddannelsen. Her er et overblik over de vigtigste – fra sms og lektier til lydbøger og film.",
    sections: [
      {
        heading: "Oplæsning i telefonen",
        paragraphs: [
          "Både iPhone og Android kan gratis læse tekst højt – fx sms'er, mails, hjemmesider og artikler. Funktionen er indbygget og skal bare slås til.",
        ],
        list: [
          "iPhone og iPad: Indstillinger › Tilgængelighed › Oplæst indhold. Slå Oplæs markering og Oplæs skærm til.",
          "Android: Under Hjælpefunktioner i indstillingerne findes en oplæsningsfunktion (Select to Speak), hvor du trykker på den tekst, du vil have læst op.",
          "Vælg en dansk stemme, så teksten bliver læst op på dansk.",
        ],
      },
      {
        heading: "Diktering: tal i stedet for at skrive",
        paragraphs: [
          "Synes du, det er svært at stave, kan du tale i stedet for at skrive. Tryk på mikrofonen på telefonens tastatur, og sig det, du vil skrive. Det virker i sms'er, mails, noter og søgefelter – også på dansk.",
          "På computeren findes der også diktering: I Windows kan du trykke Windows-tasten + H, og på Mac kan du slå diktering til under tastaturindstillingerne.",
        ],
      },
      {
        heading: "Oplæsning på computeren",
        paragraphs: [
          "Mange programmer, du allerede har, kan læse tekst højt:",
        ],
        list: [
          "Microsoft Word: Under fanen Gennemse finder du Læs højt, og under Vis finder du Fordybende læser, der også kan læse op.",
          "Microsoft Edge: Højreklik på en hjemmeside, og vælg Læs højt.",
          "Mac: Markér en tekst, højreklik, og vælg Tale › Start oplæsning.",
        ],
      },
      {
        heading: "Lydbøger og e-bøger gennem biblioteket",
        paragraphs: [
          "Med et lånerkort til biblioteket kan du gratis låne lydbøger og e-bøger på eReolen. Mange bøger findes både som lydbog og som tekst, så du kan lytte og læse med på samme tid.",
          "Er du ordblind, kan du også blive medlem af Nota, Danmarks bibliotek for mennesker med læsevanskeligheder. Her kan du låne lydbøger og bøger med oplæsning – også fagbøger og skolebøger.",
        ],
      },
      {
        heading: "Hjælp gennem skolen og uddannelsen",
        paragraphs: [
          "Mange skoler giver ordblinde elever adgang til programmer, der læser op og hjælper med stavningen. Spørg din lærer eller skolens ordblindevejleder, hvad skolen tilbyder.",
          "Tager du en ungdomsuddannelse eller en videregående uddannelse, kan du søge specialpædagogisk støtte (SPS) gennem din uddannelse. Det kan fx give adgang til it-hjælpemidler og studiestøtte, uden at du selv skal betale.",
        ],
      },
      {
        heading: "Oplæste undertekster på film",
        paragraphs: [
          "Telefonens oplæsning kan ikke følge med underteksterne på en film, fordi de står på tv- eller biografskærmen og skifter hvert par sekunder. Det klarer SubReader: Appen lytter med, finder selv ud af, hvor langt du er i filmen, og læser de danske undertekster højt i dine høretelefoner.",
          "I biografer med SubReader er det gratis: Du henter appen gratis, opretter en gratis bruger og kan få læst underteksterne op på alle film med danske undertekster i de sale, hvor biografen har SubReader.",
        ],
      },
    ],
    faq: [
      {
        q: "Hvilke hjælpemidler til ordblinde er gratis?",
        a: "Oplæsning og diktering i telefonen og på computeren er gratis og indbygget. Lydbøger kan lånes gratis på biblioteket og hos Nota, og oplæste undertekster i biografer med SubReader er gratis.",
      },
      {
        q: "Kan min telefon læse tekst op på dansk?",
        a: "Ja. Både iPhone og Android har indbygget oplæsning, hvor du kan vælge en dansk stemme. Slå den til under tilgængelighed eller hjælpefunktioner i indstillingerne.",
      },
      {
        q: "Hvordan får jeg underteksterne læst op på film?",
        a: "Med SubReader. Appen læser de danske undertekster højt, mens du ser filmen. I biografer med SubReader er det gratis, og på streamingtjenester kan nye brugere prøve gratis i en prøveperiode uden binding.",
      },
    ],
    related: ["app-til-ordblinde", "app-til-oplaesning-af-tekst", "gratis-oplaesning-i-biografen"],
  },
];

export const guideBySlug = (slug: string): Guide | undefined => guides.find((g) => g.slug === slug);
