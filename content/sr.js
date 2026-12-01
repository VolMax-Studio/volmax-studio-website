// Srpski tekst sajta — VolMax Commercial Alignment R1.0 (lingvistički prolaz 2)
const sr = {
  meta: {
    title: "VolMax Studio Lab — Nezavisna tehnička verifikacija",
    description: "Nezavisna verifikacija AI modela, softvera, tehničkih podataka i baterijskih i energetskih sistema. Unapred utvrđena pravila. Ponovljivi dokazi. Jasno ograničeni zaključci.",
    ogDescription: "Vi gradite sistem. Mi nezavisno proveravamo da li dokazi opravdavaju poverenje u njega."
  },
  nav: {
    services: "Usluge",
    receive: "Šta dobijate",
    process: "Kako radimo",
    evidence: "Dokazi",
    method: "Metod",
    about: "O nama",
    contact: "Angažujte nas"
  },
  hero: {
    badge: "Nezavisna tehnička verifikacija",
    title: "Vi gradite sistem. Mi nezavisno proveravamo da li dokazi opravdavaju poverenje u njega.",
    sub: "Nezavisna provera AI modela, softvera, tehničkih podataka i inženjerskih sistema.",
    method: "Unapred utvrđena pravila. Ponovljivi dokazi. Jasno ograničeni zaključci.",
    cta1: "Zatražite proveru",
    cta2: "Pogledajte dokaze"
  },
  services: {
    eyebrow: "Šta proveravamo",
    title: "Četiri oblasti. Jedan metod.",
    subtitle: "Za inženjerske timove, AI i softverske kompanije, investitore u energetske projekte, savetnike kreditora i osiguravače kojima je potrebna nezavisna provera pre nego što se oslone na neki rezultat.",
    items: [
      {
        name: "Verifikacija AI i ML modela",
        desc: "Validacija modela, curenje podataka, pouzdanost evaluacije i ponovljivost rezultata.",
        points: ["Validacija modela i ponovljivost rezultata", "Curenje podataka između skupova za trening i test", "Provera naučnih i eksperimentalnih tvrdnji"]
      },
      {
        name: "Ispravnost softvera i podataka",
        desc: "Pregled repozitorijuma, numerička ispravnost i ponovljive greške.",
        points: ["Nezavisan pregled Python repozitorijuma", "Ispravnost obrade podataka i proračuna", "Ponovljive greške potkrepljene regresionim testovima"]
      },
      {
        name: "Baterijski i energetski sistemi",
        desc: "SOH/RUL, telemetrija, performanse i dokazi za prijem sistema.",
        points: ["Verifikacija SOH/RUL modela", "Telemetrija i dokazi o performansama baterijskih sistema (BESS)", "Pregled dokaza za puštanje u rad i prijem, uključujući izvezene SCADA, BMS i EMS zapise"]
      },
      {
        name: "Tehnički dokazi i dokumentacija",
        desc: "Provera tvrdnji, sledljivost i dovoljnost dokaza.",
        points: ["Povezanost tvrdnji, zahteva i dokaza", "Procena da li su dokazi dovoljni", "Pregled tehničke i naučne dokumentacije"]
      }
    ]
  },
  receive: {
    eyebrow: "Šta dobijate",
    title: "Unapred znate šta ćete dobiti.",
    subtitle: "Svaki angažman se završava pisanim izveštajem čiji se nalazi mogu ponoviti. Sadržaj izveštaja je dogovoren unapred — zaključak nije.",
    items: [
      { name: "Jasno definisan predmet provere", desc: "Tačno određena tvrdnja, sistem ili repozitorijum — i šta nije obuhvaćeno proverom." },
      { name: "Nalazi zasnovani na dokazima", desc: "Svaki nalaz je povezan sa konkretnim podacima, kodom ili dokumentom." },
      { name: "Ponovljivi testovi", desc: "Skripte, testovi ili postupci kojima se nalazi mogu ponoviti, gde je to primenljivo." },
      { name: "Procena značaja nalaza", desc: "Koliko je svaki nalaz važan za tvrdnju na koju se oslanjate." },
      { name: "Nezavisni zaključak", desc: "Zaključak u granicama dogovorenog predmeta provere — ne izvan njih." },
      { name: "Preporuke po prioritetu", desc: "Šta prvo treba ispraviti ili dokumentovati." },
      { name: "Jasno navedena ograničenja", desc: "Šta se na osnovu dokaza ne može utvrditi i koja pitanja ostaju otvorena." }
    ],
    outcomesTitle: "Mogući ishodi",
    outcomes: [
      { label: "Tvrdnja potkrepljena", desc: "Dokazi podržavaju proveravanu tvrdnju.", tone: "green" },
      { label: "Tvrdnja opovrgnuta", desc: "Dokazi su u suprotnosti sa proveravanom tvrdnjom.", tone: "red" },
      { label: "Nije dokazano", desc: "Raspoloživi dokazi nisu dovoljni za konačan zaključak. To ne znači da je tvrdnja netačna.", tone: "amber" }
    ],
    outcomesNote: "U tehničkim izveštajima koristimo detaljnije oznake na engleskom, prema metodologiji (na primer: Not Demonstrated, Verified with Limitations, Inconsistent, Deferred).",
    noGuaranteeTitle: "Šta ne obećavamo",
    noGuarantee: "Ni povoljan rezultat, ni pronađenu grešku. Naši zaključci ne zavise od toga kakav se ishod očekuje. Ako sistem izdrži proveru, to je validan rezultat. Ako dokazi nisu dovoljni, i to je validan rezultat.",
    remediationTitle: "Provera i otklanjanje grešaka su odvojeni poslovi",
    remediation: "Otklanjanje onoga što provera otkrije poseban je angažman, koji se dogovara posle izveštaja. Proveru sopstvene ispravke nikada ne predstavljamo kao nezavisnu verifikaciju."
  },
  process: {
    eyebrow: "Kako radimo",
    title: "Provera unapred definisanog obima, u četiri koraka.",
    subtitle: "Ovo nije sertifikacija, akreditacija ni regulatorno odobrenje. Dobijate nezavisnu tehničku procenu čiji se nalazi mogu ponoviti.",
    steps: [
      { name: "Obim", desc: "Dogovaramo šta tačno proveravamo, koje dokaze možete da nam stavite na raspolaganje i šta isporučujemo." },
      { name: "Pravila", desc: "Pravila provere i kriterijumi za zaključak zapisuju se pre nego što pregledamo dokaze." },
      { name: "Provera", desc: "Nezavisna analiza, ponavljanje proračuna i testiranje. Sistem koji proveravamo ne razvijamo i ne podešavamo." },
      { name: "Izveštaj", desc: "Nalazi, ponovljivi testovi, procena značaja, zaključak u granicama dokaza i jasno navedena ograničenja." }
    ]
  },
  evidence: {
    eyebrow: "Javni dokazi",
    title: "Organizovano prema pitanju na koje tražite odgovor.",
    subtitle: "Javno dostupan rad na otvorenim podacima i open-source softveru, koji svako može da proveri. Ovo su nezavisne demonstracije i istraživanja — ne klijentski angažmani.",
    groups: [
      {
        question: "Da li softver daje ispravne rezultate?",
        service: "Ispravnost softvera i podataka",
        intro: "Ponovljive greške koje smo pronašli u open-source softveru koji nismo mi pisali i prijavili autorima, uz testove. Za otvorene PR-ove nalaz je opisan onako kako je naveden u PR-u, pod uslovima reprodukcije koji su tamo navedeni, i autori projekta ga još nisu potvrdili. Stanje: decembar 2026.",
        items: [
          { title: "PowSyBl — MatpowerImporter", desc: "Čisto otporni šantovi (Gs ≠ 0, Bs = 0) bili su pri uvozu odbacivani bez upozorenja. Ispravka je prihvaćena u izvornom projektu.", status: "Ispravka prihvaćena u izvornom projektu", kind: "merged", links: [{ label: "PR #4241", url: "https://github.com/powsybl/powsybl-core/pull/4241" }] },
          { title: "PyProBE — uvoz BioLogic podataka", desc: "Pri uvozu više fajlova, dvosmisleno prepoznavanje kolona sa jedinicama moglo je da učini da izračunati kapacitet zavisi od nasumičnog hash seed-a. Ispravka je prihvaćena u izvornom projektu.", status: "Ispravka prihvaćena u izvornom projektu", kind: "merged", links: [{ label: "PR #418", url: "https://github.com/ImperialCollegeLondon/PyProBE/pull/418" }] },
          { title: "FlexMeasures — PandasReporter", desc: "Posle promene vremenske rezolucije, konverzija jedinica koristila je prvobitnu rezoluciju senzora, pa je ukupna energija zavisila od izabrane rezolucije. Predati ispravka i regresioni testovi.", status: "Predato — otvoren PR", kind: "review", links: [{ label: "PR #2876", url: "https://github.com/FlexMeasures/flexmeasures/pull/2876" }] },
          { title: "battery-data-toolkit — SignConventionChecker", desc: "Provera je menjala same sirove podatke o bateriji, zbog čega je kasniji izvoz u HDF5 format pucao.", status: "Predato — otvoren PR", kind: "review", links: [{ label: "PR #150", url: "https://github.com/ROVI-org/battery-data-toolkit/pull/150" }] },
          { title: "canopen — pakovanje celih brojeva", desc: "Prekoračenje bez upozorenja pri pakovanju 24-, 40-, 48- i 56-bitnih celih brojeva.", status: "Predato — otvoren PR", kind: "review", links: [{ label: "PR #687", url: "https://github.com/canopen-python/canopen/pull/687" }] },
          { title: "ocpp — OCPP 2.1 SoC/SoH", desc: "Vrednosti SoC i SoH serijalizovane su pod pogrešnim ključevima za datu šemu.", status: "Predato — otvoren PR", kind: "review", links: [{ label: "PR #796", url: "https://github.com/mobilityhouse/ocpp/pull/796" }] },
          { title: "lightcone-cli (ASTRA) — okruženje recepata", desc: "Nasleđena promenljiva okruženja BASH_ENV omogućavala je da se inicijalizacija shell-a sa računara domaćina izvrši pre svakog recepta, mimo deklarisanog okruženja.", status: "Predato — otvoren PR", kind: "review", links: [{ label: "PR #298", url: "https://github.com/LightconeResearch/lightcone-cli/pull/298" }] },
          { title: "Power_Signal_Tools_Portfolio", desc: "Naša biblioteka za obradu signala (RMS, THD, DWT, Hilbert), pokrivena testovima, na kojoj se zasnivaju merenja u našim proverama. Pokazuje kako razvijamo i testiramo softver — nije nezavisna provera.", status: "Sopstveni softver", kind: "author", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/Power_Signal_Tools_Portfolio" }] }
        ]
      },
      {
        question: "Da li su rezultati evaluacije ML modela pouzdani?",
        service: "Verifikacija AI i ML modela",
        intro: "Proveravamo kako je model ili skup podataka evaluiran, a ne samo prijavljeni rezultat.",
        items: [
          { title: "OscGrid — provera podele podataka", desc: "Nezavisno ponovljena objavljena podela javnog skupa oscilograma na trening i test: grupisanje po izvornom snimku, zastupljenost klasa i pokrivenost ulaznih kanala. Nalaz je prijavljen autorima, uz predlog opcione podele grupisane po snimku.", status: "Nezavisna provera · PR otvoren", kind: "independent", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/oscgrid-measurement-audit" }, { label: "Issue #15", url: "https://github.com/AIRI-Institute/oscgrid/issues/15" }, { label: "PR #16", url: "https://github.com/AIRI-Institute/oscgrid/pull/16" }] },
          { title: "Battery_Health_Portfolio", desc: "SOH/RUL istraživanje na NASA PCoE i Severson/Attia podacima, predstavljeno zajedno sa svojim ograničenjima: gde rana prognoza ne radi i gde je naš sopstveni postupak precenio rezultat.", status: "Sopstveno istraživanje", kind: "author", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/Battery_Health_Portfolio" }] }
        ]
      },
      {
        question: "Da li energetski sistem ispunjava ono što se za njega tvrdi?",
        service: "Baterijski i energetski sistemi",
        intro: "Javno objavljene tvrdnje o radu postrojenja, rekonstruisane iz nezavisne javne telemetrije. Svaki nalaz se iskazuje posebno.",
        items: [
          { title: "ERCOT — Anole (240 MW / 480 MWh)", desc: "Snaga i energija dokazane do SCED granica. Konzistentnost stanja napunjenosti (SoC) nije zadovoljena po strogom pravilu; tumačenje SoC polja je odloženo.", status: "Nezavisna provera · DOI", kind: "independent", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/volmax-ercot-anole-audit" }, { label: "DOI", url: "https://doi.org/10.5281/zenodo.21304135" }] },
          { title: "ERCOT — Bat Cave (100 MW / 100 MWh)", desc: "Najveća zabeležena snaga bila je 72,61 MW, a dispečerski nalozi nisu prelazili 84,5 MW, pa snaga od 100 MW nije dokazana iz javne telemetrije — što ne znači da je postrojenje ne može dostići. Energija nije verifikovana. Tumačenje SoC polja je odloženo.", status: "Nezavisna provera · DOI", kind: "independent", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/volmax-ercot-batcave-audit" }, { label: "DOI (v1.0.4)", url: "https://doi.org/10.5281/zenodo.21416615" }] },
          { title: "AEMO NEM — provera dispečinga flote", desc: "Za 16 jedinica proverena je usklađenost sa dispečerskim nalozima, uz nalaz o tome koliko se FCAS usluge mogu proveriti iz javnih podataka.", status: "Nezavisna provera · DOI", kind: "independent", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/volmax-aemo-dispatch-audit" }, { label: "DOI", url: "https://doi.org/10.5281/zenodo.21190094" }] },
          { title: "BESS terenski podaci (PNNL/EPRI ENW)", desc: "Pet opisnih energetskih odnosa, od 74,5% do 88,9%, u zavisnosti od mernog mesta i vremenskog prozora. Ugovorna efikasnost punjenja i pražnjenja (RTE) nije dokazana.", status: "Rekonstrukcija javnih podataka", kind: "independent", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/bess-field-evidence" }] },
          { title: "VolMax Battery Verification Lab", desc: "Javni demonstrator v0.1: zdravlje baterija, terenska telemetrija baterijskih sistema i dokazi za procenu baterija za drugi život. Nije sertifikat, baterijski pasoš niti FAT/SAT rezultat.", status: "Javni demonstrator", kind: "author", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/volmax-battery-verification-lab" }, { label: "Demo", url: "https://volmax-battery-verification-lab.vercel.app" }] }
        ]
      },
      {
        question: "Da li dokazi opravdavaju zaključak?",
        service: "Tehnički dokazi i dokumentacija",
        intro: "Kada zapisi dokazuju da je obaveza ispunjena, kada dokazuju da je prekršena — a kada ne dokazuju ni jedno ni drugo.",
        items: [
          { title: "BESS — prioritet rezerve lokacije", desc: "Mogu li SCADA/EMS/BMS zapisi da dokažu da li je ugovorna rezerva lokacije poštovana tokom tržišnog dispečinga? Tri slučaja: rezerva poštovana, rezerva prekršena i prekid telemetrije na osnovu kog se ne može zaključiti ni jedno ni drugo.", status: "Sintetički primer", kind: "synthetic", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/bess-priority-evidence-showcase" }] },
          { title: "P10 Verification Method", desc: "Dokumentovani metod na kome počivaju naši zaključci: tvrdnja, unapred utvrđena pravila, dokazi, izvršenje, ograničen zaključak, potvrda.", status: "Metodologija", kind: "research", links: [{ label: "Repozitorijum", url: "https://github.com/VolMax-Studio/P10-Verification-Method" }] }
        ]
      }
    ],
    btnGithub: "Sav javni rad na GitHub-u →"
  },
  method: {
    eyebrow: "Metod i istraživanje",
    title: "P10 verifikacioni metod",
    desc: "Naše usluge se zasnivaju na dokumentovanom metodu verifikacije, koji najpre primenjujemo na sopstveni rad. Metod se vremenom razvijao, pa nije u istom obliku primenjen na svaki raniji projekat; u svakom repozitorijumu je navedeno šta je tačno urađeno.",
    chain: ["Tvrdnja", "Pravila", "Dokazi", "Izvršenje", "Ograničen zaključak", "Potvrda"],
    principles: [
      { title: "Pravila pre provere", desc: "Pravila provere i kriterijumi za zaključak utvrđuju se pre pregleda dokaza. Ako je provera javno preregistrovana, repozitorijum sadrži link ka zapisu." },
      { title: "Nezavisni dokazi", desc: "Primarni izvori gde god postoje, uz heševe artefakata tamo gde ih provera beleži." },
      { title: "Ponovljivost", desc: "Javni rad ima otvoren kod. Odabrane provere su dodatno trajno arhivirane na Zenodu, sa DOI oznakom." },
      { title: "Javni registar grešaka", desc: "Greške u našem objavljenom radu beležimo sa datumom i ne brišemo ih." }
    ],
    btnLink: "Pročitajte opis metoda →",
    btnFailures: "Javni registar grešaka →",
    researchTitle: "Istraživanje u oblasti verifikacije",
    researchDesc: "Istraživanje kojim razvijamo alate za naše usluge.",
    research: [
      { name: "P10 Underdetermination Profile", desc: "Povezivanje oznake NotDemonstrated(reason=underdetermined) sa dva konkretna scenarija koja su oba u skladu sa istim dokazima.", status: "Release candidate (v0.1.1)", url: "https://github.com/VolMax-Studio/p10-underdetermination-profile" },
      { name: "P10 Core", desc: "Jezgro verifikacionog protokola, razvijano u Lean-u.", status: "Istraživanje", url: "https://github.com/VolMax-Studio/p10-core" },
      { name: "Representation Lifting S1", desc: "Preregistrovana Lean 4 studija na unapred neviđenim grupama teorema.", status: "Slepa evaluacija predstoji", url: "https://github.com/VolMax-Studio/representation-lifting-s1" },
      { name: "Formalna matematika (Lean 4)", desc: "Mašinski provereni rezultati koji razdvajaju formalnu izvodljivost od tumačenja.", status: "Mašinski provereno", url: "https://github.com/VolMax-Studio/primitive-composition-square-content-s1" }
    ]
  },
  trust: {
    eyebrow: "Granice poverenja",
    title: "Šta naši dokazi ne tvrde.",
    subtitle: "Ove granice navodimo izričito.",
    items: [
      { term: "Formalni dokaz nije isto što i tačno značenje", desc: "Dokaz u Lean-u pokazuje da teorema sledi iz zadatih aksioma. Ne pokazuje da formalni iskaz verno izražava prvobitnu tvrdnju." },
      { term: "Heš nije dokaz ispravnosti", desc: "SHA-256 heš utvrđuje koji su podaci analizirani. Ne govori ništa o tome da li je analiza ispravna." },
      { term: "Javna telemetrija nije zamena za direktna merenja", desc: "Javni tržišni podaci omogućavaju da se rekonstruiše dispečing. Ne zamenjuju merenja na samom postrojenju." },
      { term: "Ponovljen rezultat ne potvrđuje teoriju", desc: "Kada ponovimo objavljeni broj, potvrđujemo proračun — ne i teoriju iz koje je proistekao." }
    ]
  },
  about: {
    eyebrow: "Osnivač",
    title: "Ivan Nestorov",
    desc1: "Decenije praktičnog rada u industrijskoj elektrotehnici, danas primenjene na nezavisnu verifikaciju AI modela, softvera, tehničkih podataka i energetskih sistema.",
    desc2: "U svom radu spajam praktično iskustvo iz industrijske elektrotehnike sa analizom softvera, evaluacijom modela mašinskog učenja i tehničkom verifikacijom čiji se rezultati mogu ponoviti. Zato mogu da proverim ne samo da li je proračun tačan, već i da li su njegovi ulazi, pretpostavke i zaključci u skladu sa fizičkim sistemom koji opisuje.",
    hardware: "VolMax razvija i hardver i edge rešenja — ugrađenu obradu signala na STM32/ESP32 i rad na konceptu hardverske sigurnosne blokade. Ovaj rad doprinosi mernoj strani naših provera.",
    quote: "Merenje nije zaključak. Put od jednog do drugog mora moći da se proveri."
  },
  engage: {
    eyebrow: "Angažujte VolMax",
    title: "Počnite proverom unapred definisanog obima.",
    model: "Nezavisne tehničke provere · Provere unapred definisanog obima · B2B ugovori",
    upworkTitle: "Angažovanje preko Upworka",
    upworkDesc: "Ugovorite proveru unapred definisanog obima preko Upworka.",
    upworkBtn: "Upwork profil →",
    b2bTitle: "Direktan B2B upit",
    b2bDesc: "Za veće ili industrijske angažmane, ugovor se zaključuje direktno sa firmom VolMax Studio Lab d.o.o. iz Srbije. Radimo na daljinu, sa klijentima širom sveta, u meri u kojoj to ugovorni i pravni uslovi dozvoljavaju.",
    b2bBtn: "Pišite nam →",
    inquiry: "U upitu je korisno navesti: šta treba proveriti, koje dokaze možete da podelite (podatke, kod, dokumente) i u kom roku.",
    prepare: "Kako da pripremite zahtev za proveru →",
    company: "VolMax Studio Lab d.o.o.",
    email: "volmax.core@gmail.com",
    github: "github.com/VolMax-Studio",
    linkedin: "linkedin.com/in/ivan-nestorov-274157371"
  },
  footer: { registry: "Javni registar grešaka" }
};

export default sr;
