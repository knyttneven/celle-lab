/**
 * Cell type data for Celle-laboratoriet.
 * 3D models sourced from:
 *   - GordenSun/LearningCell (https://github.com/GordenSun/LearningCell)
 *   - NIH 3D Print Exchange (https://3d.nih.gov) via cclank/cell-architecture-studio
 *     (https://github.com/cclank/cell-architecture-studio)
 * See CREDITS.md for full attribution per model.
 */
export interface OrganelleEntry {
  id: string;
  nameNo: string;
  nameEn: string;
  analogy: string;
  facts: [string, string, string];
  size: string;
  difficulty: 'ungdomsskole' | 'vg1' | 'vg2-vg3';
  curriculum: string;
}

export interface CellModel {
  id: string;
  nameNo: string;
  nameEn: string;
  subtitle: string;
  category: string;
  type: 'eukaryot' | 'prokaryot';
  description: string;
  size: string;
  foundIn: string;
  visibleInLM: string;
  accent: string;
  difficulty: 'ungdomsskole' | 'vg1' | 'vg2-vg3';
  curriculumGoal: string;
  organelles: OrganelleEntry[];
  features: { name: string; detail: string }[];
  funFact: string;
  whereItOccurs: { text: string; habitat: string };
  modelUrl: string;
  imageUrl: string;
  fileSize: number;
  defaultRotationY: number;
  displayScale: number;
}

const BASE = import.meta.env.BASE_URL;
const asset = (p: string) => `${BASE}${p}`.replace(/\/+/g, '/');

export const MODELS: CellModel[] = [
  {
    id: 'plant-cell',
    nameNo: 'Plantecelle',
    nameEn: 'Plant Cell',
    subtitle: 'Eukaryot celle · Autotroft organism',
    category: 'Eukaryot celle',
    type: 'eukaryot',
    accent: '#7fb069',
    difficulty: 'ungdomsskole',
    curriculumGoal: 'Utforske og beskrive oppbygningen av celler hos ulike organismer (LK20, 8–10)',
    description:
      'Plantecellen er den grunnleggende byggesteinen i alle planter. Den har en stiv cellevegg av cellulose, kloroplaster som utfører fotosyntese, og en stor sentralvakuole som lagrer vann og gir cellen mekanisk styrke. Takket være kloroplastene kan planteceller omdanne solenergi til organiske forbindelser som nærer hele økosystemet.',
    size: '10–100 µm',
    foundIn: 'Planter: blad, røtter, stengel, blomster og frukter',
    visibleInLM: 'Ja',
    organelles: [
      {
        id: 'cellevegg',
        nameNo: 'Cellevegg',
        nameEn: 'Cell wall',
        analogy: '🧱 Den stive ytterytterkappen som holder cellen i form',
        facts: [
          'Bygget av cellulose-fibre som gir mekanisk styrke og beskyttelse mot osmotisk trykk.',
          'Sekundær cellevegg hos treaktige planter impregneres med lignin, som gir stivhet og vannmotstand.',
          'Plasmodesmata (kanaler gjennom veggen) kobler nabocelleers cytoplasma og muliggjør celletil-celle-kommunikasjon.',
        ],
        size: '0.1–10 µm tykkelse',
        difficulty: 'ungdomsskole',
        curriculum: 'Utforske cellebiologi hos ulike organismer (LK20, 8–10)',
      },
      {
        id: 'kloroplast',
        nameNo: 'Kloroplast',
        nameEn: 'Chloroplast',
        analogy: '☀️ Solcellepanelet som omdanner lys til sukker',
        facts: [
          'Fanger sollys med klorofyll og omdanner det til glukose og oksygen gjennom fotosyntese.',
          'Thylakoidmembranene er stablet i grana; lystreaksjonene skjer her, mørkerekaksjonene i stroma.',
          'Har eget sirkulært DNA og 70S-ribosomer — bevis på endosymbiotisk bakterieopprinnelse.',
        ],
        size: '4–8 µm lengde',
        difficulty: 'ungdomsskole',
        curriculum: 'Forklare fotosyntesen og dens betydning for liv på Jorda (LK20, 8–10)',
      },
      {
        id: 'sentralvakuole',
        nameNo: 'Sentralvakuole',
        nameEn: 'Central vacuole',
        analogy: '🪣 Den store lagertanken som gir cellen stivhet',
        facts: [
          'Kan utgjøre opptil 90 % av cellens volum og presser cytoplasma mot celleveggen (turgortrykk).',
          'Lagrer vann, sukker, pigmenter, aminosyrer og giftstoffer som beskytter mot planteetere.',
          'Regulerer pH og ionehomeostase; bidrar til autofagi ved å bryte ned utslitte organeller.',
        ],
        size: 'Opptil 80 µm i diameter',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for oppbygning og funksjon av celler og organeller (LK20, Vg1)',
      },
      {
        id: 'cellekjerne-plante',
        nameNo: 'Cellekjerne',
        nameEn: 'Nucleus',
        analogy: '🧠 Kontrollsenteret som styrer all celleaktivitet',
        facts: [
          'Inneholder cellens DNA fordelt på kromosomer, og regulerer all genuttrykk.',
          'Dobbelt kjernemembran med kjerneporer styrer inn- og utrafikk av RNA og proteiner.',
          'Nukleolus inni kjernen produserer rRNA og setter sammen ribosomunderenheter.',
        ],
        size: '5–10 µm diameter',
        difficulty: 'ungdomsskole',
        curriculum: 'Utforske og beskrive cellebiologi (LK20, 8–10)',
      },
      {
        id: 'mitokondrie-plante',
        nameNo: 'Mitokondrier',
        nameEn: 'Mitochondria',
        analogy: '⚡ Kraftverket som produserer cellens energi',
        facts: [
          'Produserer ATP gjennom aerob celleånding ved å oksidere glukose.',
          'Cristae (folder i indre membran) øker overflaten for elektrontransportkjeden.',
          'Eget DNA og 70S-ribosomer støtter teorien om endosymbiotisk bakterieopprinnelse.',
        ],
        size: '1–10 µm lengde',
        difficulty: 'ungdomsskole',
        curriculum: 'Gjøre rede for energiomsetning i celler (LK20, 8–10)',
      },
      {
        id: 'ribosom-plante',
        nameNo: 'Ribosomer',
        nameEn: 'Ribosomes',
        analogy: '🏭 Proteinfabrikken som leser DNA-instruksjonene',
        facts: [
          'Leser mRNA og kobler aminosyrer til proteinkjeder — kalt translasjon.',
          'Eukaryote ribosomer er 80S (stor 60S + liten 40S underenhet).',
          'Ribosomalt RNA (rRNA) har katalytisk aktivitet; ribosomet er et ribozym.',
        ],
        size: '25–30 nm diameter',
        difficulty: 'vg1',
        curriculum: 'Beskrive transkripsjon og translasjon (LK20, Vg1)',
      },
    ],
    features: [
      { name: 'Cellevegg', detail: 'Bygget av cellulose; gir form og beskyttelse mot osmotisk trykk' },
      { name: 'Kloroplast', detail: 'Fotosyntesens sted; omdanner sollys til glukose og oksygen' },
      { name: 'Sentralvakuole', detail: 'Lagrer vann og næring; skaper turgortrykk som holder cellen stram' },
      { name: 'Cellekjerne', detail: 'Kontrollsenteret; inneholder DNA og regulerer genuttrykk' },
      { name: 'Mitokondrier', detail: 'Produserer ATP gjennom celleånding' },
      { name: 'Endoplasmatisk retikulum og Golgiapparatet', detail: 'Proteinsyntese, -modifisering og transport' },
    ],
    funFact:
      'Ett enkelt blad kan inneholde millioner av kloroplaster. De produserer daglig nok oksygen til å holde en person i live.',
    whereItOccurs: {
      text: 'Fra mose til regnskogens høyeste trær — planteceller bygger opp alt grønt liv på Jorda.',
      habitat: 'Landplanter · Vannplanter · Alger · Bregner',
    },
    modelUrl: asset('models/plant-cell.glb'),
    imageUrl: asset('images/plant-cell.jpg'),
    fileSize: 6030628,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.4,
  },
  {
    id: 'animal-cell',
    nameNo: 'Dyrecelle',
    nameEn: 'Animal Cell',
    subtitle: 'Eukaryot celle · Heterotroft organism',
    category: 'Eukaryot celle',
    type: 'eukaryot',
    accent: '#e8859a',
    difficulty: 'ungdomsskole',
    curriculumGoal: 'Utforske og beskrive oppbygningen av celler hos ulike organismer (LK20, 8–10)',
    description:
      'Dyrecellen mangler cellevegg og kloroplaster, og er dermed mer fleksibel i form enn plantecellen. Den er avhengig av å ta opp organiske forbindelser fra omgivelsene for å skaffe energi. Lysosomer bryter ned avfall og brukte organeller, og sentriolene styrer celledeling.',
    size: '10–30 µm',
    foundIn: 'Alle dyr: muskler, nerver, blod, organer og bindevev',
    visibleInLM: 'Ja',
    difficulty: 'ungdomsskole',
    curriculumGoal: 'Utforske og beskrive cellebiologi (LK20, 8–10)',
    organelles: [
      {
        id: 'cellemembran',
        nameNo: 'Cellemembran',
        nameEn: 'Cell membrane',
        analogy: '🚪 Den selektive dørvakten som kontrollerer hva som slipper inn og ut',
        facts: [
          'Fosfolipiddobbeltlag med innebygde proteiner — flytende mosaikk-modellen.',
          'Kanalproteiner og pumper regulerer transport av ioner, sukker og aminosyrer.',
          'Kolesterol i membranen stabiliserer fluiditeten ved varierende temperaturer.',
        ],
        size: '7–10 nm tykkelse',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for celleoppbygning og membrantransport (LK20, Vg1)',
      },
      {
        id: 'cellekjerne-dyr',
        nameNo: 'Cellekjerne',
        nameEn: 'Nucleus',
        analogy: '🧠 Kommandosentralen med cellens komplette brukermanual',
        facts: [
          'Inneholder all cellens arveinformasjon i form av DNA pakket rundt histoner.',
          'Kjernemembranens porer (kjerneporer) er store proteinkomplekser som regulerer molekyltrafikken.',
          'Nukleolus produserer rRNA og monterer ribosomunderenheter for eksport til cytoplasma.',
        ],
        size: '5–10 µm diameter',
        difficulty: 'ungdomsskole',
        curriculum: 'Utforske og beskrive cellebiologi (LK20, 8–10)',
      },
      {
        id: 'mitokondrie-dyr',
        nameNo: 'Mitokondrier',
        nameEn: 'Mitochondria',
        analogy: '⚡ Kraftstasjonen — cellens ATP-fabrikk',
        facts: [
          'Utfører aerob celleånding og produserer det meste av cellens ATP.',
          'Indre membran er foldet til cristae som gir stor overflate for elektrontransportkjeden.',
          'Eget mitokondrie-DNA arves utelukkende fra mor; brukes i evolusjonsgenetikk.',
        ],
        size: '1–10 µm lengde',
        difficulty: 'ungdomsskole',
        curriculum: 'Gjøre rede for energiomsetning i celler (LK20, 8–10)',
      },
      {
        id: 'lysosom',
        nameNo: 'Lysosom',
        nameEn: 'Lysosome',
        analogy: '♻️ Cellens resirkuleringsstasjon og søppelkvern',
        facts: [
          'Inneholder over 50 ulike hydrolytiske enzymer som bryter ned proteiner, fett og nukleinsyrer.',
          'Opprettholder surt indre (pH 4,5–5) for å aktivere enzymene og beskytte cytoplasma.',
          'Deltar i autofagi — selektiv nedbrytning av skadet ER, mitokondrier og andre organeller.',
        ],
        size: '0.1–1,2 µm diameter',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for organellenes funksjon (LK20, Vg1)',
      },
      {
        id: 'sentrosom',
        nameNo: 'Sentrosom',
        nameEn: 'Centrosome',
        analogy: '🧭 Navigatøren som trekker i trådene under celledeling',
        facts: [
          'Består av to sentrioler omgitt av perisentrosomt materiale (PCM) som nukleerer mikrotubuli.',
          'Under mitosen danner sentrosomene det mitotiske spindelen som trekker kromosomene fra hverandre.',
          'Finnes ikke i planteceller — planter danner spindelen uten sentrioler.',
        ],
        size: '~0.5 µm diameter',
        difficulty: 'vg1',
        curriculum: 'Forklare celledeling og mitose (LK20, Vg1)',
      },
      {
        id: 'ribosom-dyr',
        nameNo: 'Ribosomer',
        nameEn: 'Ribosomes',
        analogy: '🏭 Proteinfabrikken som oversetter genetiske instruksjoner',
        facts: [
          'Leser mRNA-koden og kobler aminosyrene i riktig rekkefølge.',
          'Frie ribosomer lager proteiner til cytoplasma; de på ER lager proteiner for sekresjon.',
          'Antibiotika som streptomycin retter seg mot prokaryote 70S-ribosomer og skader ikke 80S.',
        ],
        size: '25–30 nm diameter',
        difficulty: 'vg1',
        curriculum: 'Beskrive proteinsyntese (LK20, Vg1)',
      },
    ],
    features: [
      { name: 'Cellemembran', detail: 'Fosfolipiddobbeltlag; selektivt permeabel porter for ioner og molekyler' },
      { name: 'Cellekjerne', detail: 'Arvens sentrum; inneholder DNA og nukleolus' },
      { name: 'Mitokondrier', detail: 'Produserer ATP; eget DNA og endosymbiotisk opprinnelse' },
      { name: 'Endoplasmatisk retikulum', detail: 'Grovt ER: proteinsyntese; glatt ER: lipidsyntese' },
      { name: 'Golgiapparatet', detail: 'Modifiserer og pakker proteiner for sekresjon' },
      { name: 'Lysosomer', detail: 'Nedbrytning av avfall og brukte organeller' },
    ],
    funFact:
      'Et voksent menneske har omtrent 37 000 milliarder celler. Hvert sekund deler rundt 3,8 millioner av dem seg — og like mange dør.',
    whereItOccurs: {
      text: 'Fra enkeltcellede amøber til hvaler — alle dyr er bygd av dyreceller med samme grunnleggende design.',
      habitat: 'Pattedyr · Fugler · Fisker · Insekter · Amfibier',
    },
    modelUrl: asset('models/animal-cell.glb'),
    imageUrl: asset('images/animal-cell.jpg'),
    fileSize: 10673912,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.4,
  },
  {
    id: 'white-blood-cell',
    nameNo: 'Hvit blodcelle',
    nameEn: 'White Blood Cell (Leukocyte)',
    subtitle: 'Immuncelle · Kroppens forsvarer',
    category: 'Immuncelle',
    type: 'eukaryot',
    accent: '#c8a2d8',
    difficulty: 'vg1',
    curriculumGoal: 'Gjøre rede for immunforsvarets komponenter og funksjon (LK20, Vg1)',
    description:
      'Hvite blodceller (leukocytter) er immunsystemets frontlinjesoldater. De patruljerer i blodet og lymfesystemet, oppdager inntrengere som bakterier og virus, og nøytraliserer dem gjennom fagocytose, antistoffproduksjon eller direkte celledrap. Det finnes flere typer med ulike oppgaver.',
    size: '6–20 µm',
    foundIn: 'Blod, lymfesystemet, beinmarg, milt og lymfeknuter',
    visibleInLM: 'Ja',
    organelles: [
      {
        id: 'pseudopod',
        nameNo: 'Pseudopoder',
        nameEn: 'Pseudopods',
        analogy: '🦾 Fleksible armer som strekker seg mot fiender og trekker cellen fremover',
        facts: [
          'Midlertidige cytoplasmatiske utløpere dannet ved aktin-polymerisering; brukes til bevegelse og fangst.',
          'Muliggjør fagocytose — cellen omslutter og svelger partikler, bakterier og celledebris.',
          'Kjemotaksis: pseudopodene styres mot høyere konsentrasjoner av kjemotaktiske signalstoffer.',
        ],
        size: 'Variabel, µm-skala',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for immunrespons (LK20, Vg1)',
      },
      {
        id: 'granuler',
        nameNo: 'Granula',
        nameEn: 'Granules',
        analogy: '💣 Lagrede håndgranater med giftstoffer klare til utskytning',
        facts: [
          'Membranomsluttede vesikler fylt med enzymer, antibakterielle peptider og inflammatoriske mediatorer.',
          'Degranulering frigjør innhold til fagosomer eller ekstracelluær væske for å drepe patogener.',
          'Histamin fra mastceller/basofiler utløser allergiske reaksjoner gjennom granulafrigjøring.',
        ],
        size: '0.1–1 µm diameter',
        difficulty: 'vg1',
        curriculum: 'Forstå immunforsvarets celletyper (LK20, Vg1)',
      },
      {
        id: 'kjerne-wbc',
        nameNo: 'Flerlappet cellekjerne',
        nameEn: 'Multi-lobed nucleus',
        analogy: '🍀 En flerbladet kløver — smidig kjerne for en smidig celle',
        facts: [
          'Nøytrofilenes kjerne er delt i 2–5 lapper, som gjør det lettere å passere gjennom kapillærvegger.',
          'Monocytter og makrofager har nyreformet/hesteskoformet kjerne.',
          'Lymfocytter har rund, stor kjerne som fyller det meste av cellens volum.',
        ],
        size: 'Kjernediameter: 5–8 µm',
        difficulty: 'vg1',
        curriculum: 'Identifisere ulike leukocytttyper (LK20, Vg1)',
      },
      {
        id: 'mitokondrie-wbc',
        nameNo: 'Mitokondrier',
        nameEn: 'Mitochondria',
        analogy: '⚡ Energileverandøren som driver immunresponsens intense kamp',
        facts: [
          'Leverer ATP til den energikrevende fagocytosen, cellebevegelsen og proteinsyntetesen.',
          'Aktive makrofager har langt flere mitokondrier enn hvilende leukocytter.',
          'Mitokondriell ROS (reaktive oksygenforbindelser) brukes direkte til å drepe bakterier.',
        ],
        size: '1–10 µm lengde',
        difficulty: 'ungdomsskole',
        curriculum: 'Gjøre rede for energiomsetning i celler (LK20, 8–10)',
      },
      {
        id: 'lysosom-wbc',
        nameNo: 'Lysosomer',
        nameEn: 'Lysosomes',
        analogy: '🧪 Syrebad som oppløser alt cellen har svelget',
        facts: [
          'Smelter sammen med fagosomer og danner fagolysosomer der patogener brytes ned.',
          'Lysozym og andre enzymer i lysosomene kan spalte bakterienes cellevegg.',
          'Katepsin-proteasene aktiveres av det sure miljøet (pH ~4,5) inne i lysosomene.',
        ],
        size: '0.1–1,2 µm',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for immunresponsen (LK20, Vg1)',
      },
    ],
    features: [
      { name: 'Pseudopoder', detail: 'Bevegelige utløpere for forflytning og fagocytose av inntrengere' },
      { name: 'Flerlappet kjerne', detail: 'Gir cellen fleksibilitet til å klemme seg gjennom kapillærvegger' },
      { name: 'Granula', detail: 'Lagrer enzymer og antibakterielle stoffer klare til utskytning' },
      { name: 'Lysosomer', detail: 'Nedbrytning av svelgede bakterier og celleavfall' },
      { name: 'Mitokondrier', detail: 'Energiforsyning til den aktive immunresponsen' },
    ],
    funFact:
      'Et friskt menneske produserer rundt 100 milliarder nye hvite blodceller per dag. Under en infeksjon kan produksjonen mangedobles på få timer.',
    whereItOccurs: {
      text: 'I blodet ditt patruljerer akkurat nå tusenvis av hvite blodceller — alltid klare til forsvar.',
      habitat: 'Blod · Beinmarg · Milt · Lymfeknuter · Thymus',
    },
    modelUrl: asset('models/white-blood-cell.glb'),
    imageUrl: asset('images/white-blood-cell.jpg'),
    fileSize: 10812336,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.4,
  },
  {
    id: 'neuron',
    nameNo: 'Nervecelle',
    nameEn: 'Neuron',
    subtitle: 'Eksitabel celle · Informasjonsformidler',
    category: 'Nervecelle',
    type: 'eukaryot',
    accent: '#f0a868',
    difficulty: 'vg1',
    curriculumGoal: 'Beskrive nervesystemets oppbygning og funksjon (LK20, Vg1)',
    description:
      'Nervecellen (nevronen) er nervesystemets funksjonelle enhet. Den tar imot signaler gjennom dendritter, integrerer dem i cellekroppen og sender elektriske impulser langs aksonen til neste celle. Myelinskjeden rundt aksonen øker ledningshastigheten dramatisk. Menneskets hjerne rommer rundt 86 milliarder slike celler.',
    size: 'Cellekropp 4–100 µm; akson opptil 1 meter',
    foundIn: 'Hjerne, ryggmarg og perifere nerver i hele kroppen',
    visibleInLM: 'Ja (krever farging)',
    organelles: [
      {
        id: 'dendritt',
        nameNo: 'Dendritter',
        nameEn: 'Dendrites',
        analogy: '📡 Antenner som mottar signaler fra tusenvis av naboceller',
        facts: [
          'Forgreinede utløpere fra cellekroppen som mottar synaptiske inngangssignaler.',
          'Dendritiske pigger (spines) er spesialiserte kontaktpunkter som øker mottagelig overflate.',
          'Langvarig potensiering (LTP) i dendritter er den cellulære mekanismen bak læring og hukommelse.',
        ],
        size: 'Variabel, µm til mm',
        difficulty: 'vg1',
        curriculum: 'Beskrive nervesystemets oppbygning (LK20, Vg1)',
      },
      {
        id: 'akson',
        nameNo: 'Akson',
        nameEn: 'Axon',
        analogy: '📞 Den lange telefontråden som sender meldinger til neste celle',
        facts: [
          'Leder aksjonspotensial fra cellekroppen ut til aksonterminalene — kan være opptil 1 meter lang.',
          'Aksjonspotensial er et alt-eller-intet-signal basert på depolarisering og repolarisering av membranen.',
          'Ranviers innsnøringer (ubedekkede flekker på myelinert akson) muliggjør saltatorisk ledning.',
        ],
        size: 'Opptil 1 meter lengde; 0.2–20 µm diameter',
        difficulty: 'vg1',
        curriculum: 'Beskrive nervesignaler og aksjonspotensial (LK20, Vg1)',
      },
      {
        id: 'myelinskjede',
        nameNo: 'Myelinskjede',
        nameEn: 'Myelin sheath',
        analogy: '🛡️ Isolasjonstapen rundt ledningen som får signalet til å gå lynraskt',
        facts: [
          'Dannes av Schwann-celler (perifert nervesystem) eller oligodendrocytter (sentralnervesystem).',
          'Øker ledningshastigheten fra ~1 m/s til over 100 m/s gjennom saltatorisk ledning.',
          'Ødeleggelse av myelinskjeden (demyelinisering) fører til sykdommer som multippel sklerose (MS).',
        ],
        size: 'Variabel segmentlengde (internoder)',
        difficulty: 'vg1',
        curriculum: 'Beskrive myeliniseringens effekt på nerveledning (LK20, Vg1)',
      },
      {
        id: 'synapse',
        nameNo: 'Synapse',
        nameEn: 'Synapse',
        analogy: '💬 Kontaktpunktet der elektrisk signal oversettes til kjemisk melding',
        facts: [
          'Den synaptiske klyft (~20 nm) krysses av nevrotransmittere (f.eks. acetylkolin, dopamin, serotonin).',
          'Eksitatoriske synapser depolariserer mottakercellen; inhibitoriske hyperpolariserer den.',
          'Langvarig potensiering og depresjon av synapser er grunnlaget for nevral plastisitet.',
        ],
        size: 'Synapseknapp: ~1 µm; klyft: ~20 nm',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for synaptisk overføring (LK20, Vg1)',
      },
      {
        id: 'nissl-legeme',
        nameNo: 'Nissl-legemer',
        nameEn: 'Nissl bodies',
        analogy: '🏭 Proteinfabrikker samlet i grupper inne i cellekroppen',
        facts: [
          'Ansamlinger av grovt endoplasmatisk retikulum og frie ribosomer; synlige i mikroskop etter farging.',
          'Produserer store mengder proteiner (nevrotransmitter-enzymer, membranproteiner, strukturproteiner).',
          'Forsvinner ved nevronale skader (kromatoylse) og er en markør for celleskade.',
        ],
        size: '1–30 µm i diameter',
        difficulty: 'vg2-vg3',
        curriculum: 'Analysere nevronets struktur og funksjon (LK20, Vg2)',
      },
    ],
    features: [
      { name: 'Cellekropp (soma)', detail: 'Integrerer inngangssignaler og huser kjernen med genetisk info' },
      { name: 'Dendritter', detail: 'Mottar signaler fra opptil 10 000 andre nevroner' },
      { name: 'Akson', detail: 'Sender aksjonspotensial — kan nå 1 meter lengde' },
      { name: 'Myelinskjede', detail: 'Øker ledningshastigheten til over 100 m/s' },
      { name: 'Synapse', detail: 'Kjemisk krysningspunkt mellom nevroner' },
      { name: 'Nissl-legemer', detail: 'Konsentrert proteinproduksjon til nevronfunksjon' },
    ],
    funFact:
      'Hjernen din har rundt 86 milliarder nevroner med over 100 000 milliarder synapser. Informasjon kan reise gjennom nervesystemet med over 400 km/t.',
    whereItOccurs: {
      text: 'Fra sneglens enkle nerveknuter til menneskets komplekse hjernebark — nevroner er informasjonsbærerne i all dyrebiologi.',
      habitat: 'Sentralnervesystem · Perifere nerver · Sensorisk organ',
    },
    modelUrl: asset('models/neuron.glb'),
    imageUrl: asset('images/neuron.jpg'),
    fileSize: 7359744,
    defaultRotationY: -Math.PI / 4,
    displayScale: 1.8,
  },
  {
    id: 'dna',
    nameNo: 'DNA-dobbeltspiral',
    nameEn: 'DNA Double Helix',
    subtitle: 'Genetisk molekyl · Livets blåkopi',
    category: 'Biologisk makromolekyl',
    type: 'eukaryot',
    accent: '#9cc4e4',
    difficulty: 'vg1',
    curriculumGoal: 'Forklare DNA-struktur og sammenheng mellom gen og egenskap (LK20, Vg1)',
    description:
      'DNA (deoksyribonukleinsyre) er bærer av all genetisk informasjon i levende organismer. To komplementære nukleotidstrenger tvinner seg rundt hverandre i en elegant dobbeltspiral. Rekkefølgen av basene A, T, G og C utgjør den genetiske koden som styrer alt fra øyenfarge til enzymer.',
    size: 'Diameter ~2 nm; total lengde i en menneskecelle ~2 meter',
    foundIn: 'Cellekjerne, mitokondrier og kloroplaster',
    visibleInLM: 'Kun i elektronmikroskop',
    organelles: [
      {
        id: 'fosfatryggard',
        nameNo: 'Fosfat-sukker-ryggard',
        nameEn: 'Phosphate-sugar backbone',
        analogy: '🪜 Sidelistene på stigen — grunnstillaset som holder spiralen oppe',
        facts: [
          'Vekslende fosfatgrupper og deoksyribose-sukker danner to antiparallelle polymerstrenger.',
          'Retningen er 5\'→3\' på én streng og 3\'→5\' på den komplementære — grunnlaget for replikasjon.',
          'Negativt ladet ryggard tiltrekker histoner og andre DNA-bindende proteiner.',
        ],
        size: '~0.34 nm per baseparsteg',
        difficulty: 'vg1',
        curriculum: 'Forklare DNA-strukturen (LK20, Vg1)',
      },
      {
        id: 'basepar-AT',
        nameNo: 'Basepar A–T',
        nameEn: 'A–T base pair',
        analogy: '🔗 Trinnene på stigen: adenin og tymin holder alltid hverandre i hånden',
        facts: [
          'Adenin (A) parer alltid med Tymin (T) via to hydrogenbindinger — Watson-Crick-reglene.',
          'Svakere binding enn G–C gjør AT-rike regioner mer tilgjengelig for transkripsjon.',
          'Thymin erstattes av Uracil (U) i RNA — viktig distinksjon mellom DNA og RNA.',
        ],
        size: '~0.34 nm høyde per basepar',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for komplementær baseparing (LK20, Vg1)',
      },
      {
        id: 'basepar-GC',
        nameNo: 'Basepar G–C',
        nameEn: 'G–C base pair',
        analogy: '💪 De sterkeste trinnene — guanin og cytosin holder ekstra godt fast',
        facts: [
          'Guanin (G) parer med Cytosin (C) via tre hydrogenbindinger — sterkere enn A–T.',
          'Høy GC-innhold øker smeltetemperaturen (Tm) for DNA — viktig i PCR-optimalisering.',
          'GC-rike promotere er vanligere i varmekjære organismer og stabiliserer genomet.',
        ],
        size: '~0.34 nm høyde per basepar',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for komplementær baseparing (LK20, Vg1)',
      },
      {
        id: 'nukleotid',
        nameNo: 'Nukleotid',
        nameEn: 'Nucleotide',
        analogy: '🧩 Den minste byggeklossen — ett sukker + én base + én fosfat',
        facts: [
          'Nukleotid = fosfatgruppe + deoksyribose-sukker + nitrogenbase (A, T, G eller C).',
          'Kovalente fosfodisterbindinger mellom nukleotider danner polynukleotidkjeden.',
          'Frie nukleotider (dNTP) brukes som råmateriale av DNA-polymerase under replikasjonen.',
        ],
        size: '~1 nm i diameter',
        difficulty: 'vg1',
        curriculum: 'Forklare DNA-strukturen og nukleotider (LK20, Vg1)',
      },
      {
        id: 'stor-fure',
        nameNo: 'Stor fure og liten fure',
        nameEn: 'Major and minor groove',
        analogy: '🔍 Spor i spiralen der proteiner kan lese DNA uten å åpne den',
        facts: [
          'Spiralens geometri skaper to spor — stor fure (~2,2 nm bred) og liten fure (~1,2 nm bred).',
          'Transkripsjonsfaktorer og restriksjonsenzymer binder seg i store fure og gjenkjenner basesekvenser.',
          'Liten fure er målsted for mindre molekyler som visse antibiotika og kreftmedisiner.',
        ],
        size: 'Stor fure: ~2,2 nm; liten fure: ~1,2 nm',
        difficulty: 'vg2-vg3',
        curriculum: 'Analysere DNA-protein-interaksjoner (LK20, Vg2–Vg3)',
      },
    ],
    features: [
      { name: 'Fosfat-sukker-ryggard', detail: 'To antiparallelle strenger av alternerende fosfat og deoksyribose' },
      { name: 'Basepar A–T', detail: 'Adenin–Tymin: to hydrogenbindinger; AT-rike sekvenser lettere å åpne' },
      { name: 'Basepar G–C', detail: 'Guanin–Cytosin: tre hydrogenbindinger; GC-rik DNA er mer stabil' },
      { name: 'Nukleotider', detail: 'Byggesteinene: fosfat + sukker + base — fire typer i alt' },
      { name: 'Stor og liten fure', detail: 'Proteiner leser DNA-sekvensen i furene uten å denaturere spiralen' },
    ],
    funFact:
      'Strekker du ut all DNA fra én menneskecelle, er den ~2 meter lang. Fra alle 37 000 milliarder celler rekker DNA-tråden til Pluto og tilbake — to ganger.',
    whereItOccurs: {
      text: 'Fra de eldste bakteriene til den komplekse menneskehjernen — DNA er livets universelle informasjonsmedium.',
      habitat: 'Bakterier · Arkeer · Eukaryoter · Virus (deler)',
    },
    modelUrl: asset('models/dna.glb'),
    imageUrl: asset('images/dna.jpg'),
    fileSize: 9977020,
    defaultRotationY: 0,
    displayScale: 1.2,
  },
  {
    id: 'bacteria',
    nameNo: 'Bakterie',
    nameEn: 'Bacterium',
    subtitle: 'Prokaryot celle · Encellet organisme',
    category: 'Prokaryot celle',
    type: 'prokaryot',
    accent: '#e67e22',
    difficulty: 'vg1',
    curriculumGoal: 'Gjøre rede for virus og bakterier som patogener og forklare grunnprinsippene for immunrespons (LK20, Vg1)',
    description:
      'Bakterier er prokaryoter — de mangler cellekjerne og membranomsluttede organeller. Arvestoffet ligger fritt i cytoplasmaet som et sirkulært DNA-molekyl (nukleoid). Celleveggen av peptidoglykan gir formen og skiller gram-positive fra gram-negative bakterier, noe som er avgjørende for valg av antibiotika.',
    size: '0,5–5 µm',
    foundIn: 'Overalt: jord, vann, luft, tarmsystem, hud',
    visibleInLM: 'Ja (med farging)',
    organelles: [
      {
        id: 'nukleoid',
        nameNo: 'Nukleoid',
        nameEn: 'Nucleoid',
        analogy: '🗂️ Arkivrommet uten dør — DNA ligger åpent i cytoplasmaet',
        facts: [
          'Inneholder bakterienes sirkulære kromosom-DNA, uten membran rundt.',
          'DNA er pakket med histonlignende proteiner (HU, H-NS) og superhelikal spenning.',
          'Hos E. coli er kromosomet ~4,6 Mb og inneholder ~4400 gener — 1000× komprimert i cellen.',
        ],
        size: '~1 µm diameter (funksjonsregion)',
        difficulty: 'vg1',
        curriculum: 'Forklare prokaryot cellestruktur og genetisk materiale (LK20, Vg1)',
      },
      {
        id: 'cellevegg-bakterie',
        nameNo: 'Cellevegg (peptidoglykan)',
        nameEn: 'Cell wall (peptidoglycan)',
        analogy: '🏰 Panseret mur som gir form og beskytter mot osmotisk trykk',
        facts: [
          'Bygget av peptidoglykan (murein) — sukkerkjeder bundet av korte peptider.',
          'Gram-positive bakterier har tykk vegg (20–80 nm); gram-negative har tynn vegg + ytre membran.',
          'Penicillin blokkerer enzymer som bygger peptidbindingene i veggen — cellen sprenges osmotisk.',
        ],
        size: '20–80 nm tykkelse',
        difficulty: 'vg1',
        curriculum: 'Forklare antibiotika og resistensmekanismer (LK20, Vg1)',
      },
      {
        id: 'ribosom-70s',
        nameNo: 'Ribosom (70S)',
        nameEn: 'Ribosome (70S)',
        analogy: '🏭 Proteinfabrikken — prokaryot utgave',
        facts: [
          'Prokaryote ribosomer er 70S (50S + 30S underenheter) — lager proteiner fra mRNA.',
          'Antibiotika som streptomycin og erytromycin binder 30S/50S og stopper proteinsyntesen.',
          '70S-ribosomer i mitokondriene er et bevis på endosymbiotisk bakterieopprinnelse.',
        ],
        size: '~20 nm diameter',
        difficulty: 'vg1',
        curriculum: 'Beskrive proteinsyntese og antibiotikavirkningsmekanismer (LK20, Vg1)',
      },
      {
        id: 'plasmid',
        nameNo: 'Plasmid',
        nameEn: 'Plasmid',
        analogy: '💾 Et ekstra minnekort med bonusgener — kan deles mellom bakterier',
        facts: [
          'Sirkulære DNA-molekyler utenom kromosomet som koder for tilleggsfunksjoner som antibiotikaresistens.',
          'Overføres mellom bakterier via konjugasjon (cellekobling) — sprer resistensgener raskt.',
          'Brukes i bioteknologi som vektorer for å sette inn fremmede gener (rekombinant DNA-teknologi).',
        ],
        size: '1–200 kbp sirkulært DNA',
        difficulty: 'vg2-vg3',
        curriculum: 'Forklare genoverføring og bioteknologiske metoder (LK20, Vg2)',
      },
      {
        id: 'flagell',
        nameNo: 'Flagell',
        nameEn: 'Flagellum',
        analogy: '🚤 Propellen som driver bakterien fremover',
        facts: [
          'Roterende proteintråd drevet av protongradienten — bakterier kan svømme mot næringsstoffer (kjemotakse).',
          'Bygget av flagellin-protein; roterer opptil 1000 omdreininger per sekund.',
          'Har H-antigen — brukes i serotyping (f.eks. E. coli O157:H7) for å identifisere stammer.',
        ],
        size: '10–20 µm lengde, ~20 nm diameter',
        difficulty: 'vg1',
        curriculum: 'Gjøre rede for bakteriers bevegelse og kjemotakse (LK20, Vg1)',
      },
    ],
    features: [
      { name: 'Nukleoid', detail: 'Sirkulært DNA-kromosom uten membran, pakket med histonlignende proteiner' },
      { name: 'Cellevegg', detail: 'Peptidoglykan-lag som gir form; tykt (gram+) eller tynt med ytre membran (gram-)' },
      { name: 'Plasmider', detail: 'Ekstra sirkulære DNA-molekyler med resistensgener, kan overføres mellom celler' },
      { name: 'Ribosomer (70S)', detail: 'Prokaryote ribosomer — mål for mange antibiotika' },
      { name: 'Flagell og pili', detail: 'Bevegelsesapparat og feste-/konjugasjonsstrukturer' },
    ],
    funFact:
      'Den menneskelige kroppen inneholder anslagsvis like mange bakterieceller som menneskeceller — ca. 38 000 milliarder — og de fleste er uunnværlige for fordøyelse, immunforsvar og vitaminsyntese.',
    whereItOccurs: {
      text: 'Bakterier finnes i alle kjente habitater på Jorda, fra kokende varme kilder til iskalde havdyp. I menneskekroppen er tykktarmen tettbefolket med hundrevis av arter.',
      habitat: 'Jord · Vann · Luft · Hav · Tarmsystem · Hud',
    },
    modelUrl: asset('models/bacteria.glb'),
    imageUrl: asset('images/bacteria.png'),
    fileSize: 483328,
    defaultRotationY: 0,
    displayScale: 1.0,
  },
];

export const DEFAULT_MODEL_ID = MODELS[0].id;
