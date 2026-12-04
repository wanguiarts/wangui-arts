import type { Exhibition, Method } from "./types";

export const site = {
  name: "WanguiArts",
  artist: "Mary Wangui Mayne",
  role: "Fine artist and artivist",
  headline: "Identity, memory, threads that hold us.",
  tagline: "African Soul · Original Art · Timeless Stories",
  lede: "Contemporary artworks inspired by African identity, heritage and culture.",
  moreWorkUrl: "https://claude.ai/artifact/CfzfY3HWkAfCWQd3VHZiVr",
  /** Google Tag Manager container ("GTM-…") or GA4 measurement ID ("G-…"). Empty = off. */
  googleAnalyticsId: "GTM-PRZ4XLCK",
  /** Google Search Console HTML-tag verification code. Empty = no tag. */
  googleSiteVerification: "EH95cUZvZswZ87WApWhJwzskPppX_wyZA27M9Xfp95k",
  contact: {
    email: "wanguiarts@gmail.com",
    phone: "+44 7904 808998",
    phoneHref: "tel:+447904808998",
    instagram: "@wanguiarts",
    instagramUrl: "https://www.instagram.com/wanguiarts/",
    linkedin: "Mary Wangui Mayne",
    linkedinUrl: "https://www.linkedin.com/in/mary-wangui-mayne-2005503ba",
  },
};

/** One paragraph for the homepage. */
export const bioShort =
  "Mary Wangui Mayne is a Kenyan-born, UK-based fine artist and artivist whose multidisciplinary practice uses art to promote social change, dialogue and empowerment. Working across drawing, painting, sculpture, photography, printmaking and her signature Uzi string art, she explores identity, cultural memory, heritage and belonging, amplifying voices that are too often unheard.";

/** Full biography for /about. */
export const bioFull = [
  "Mary Wangui Mayne is a Kenyan-born, UK-based fine artist and artivist whose multidisciplinary practice uses art to promote social change, dialogue and empowerment. Her work explores African identity, migration, belonging, racial justice, cultural memory and inequality, amplifying underrepresented voices and challenging dominant narratives.",
  "Working across drawing, painting, sculpture, photography, printmaking and her signature Uzi string-art mixed-media practice, Mary explores personal and collective histories, connecting heritage, displacement, resilience and cultural pride.",
  "Her fifteen years of experience in community and housing support inform her empathetic, ethical and socially engaged approach. She values collaboration, inclusion and creating respectful spaces for dialogue around complex social and cultural issues.",
  "Mary has exhibited at the NWSLC Hinckley campus, Nuneaton Museum & Art Gallery, Hinckley Open Exhibition Nuneaton Festival of Arts, Leeds University & Bridge Community Centre in Leeds for the Racial Justice Network event ‘Psychic Tombs’, receiving recognition for her work. As an independent artivist, she is committed to developing creative projects that honour overlooked histories, celebrate African cultural heritage, challenge racial injustice and inspire reflection, connection and positive social change.",
];

export const disciplines = [
  "Uzi string art",
  "Drawing",
  "Painting",
  "Printmaking",
  "Portraiture",
  "Sculpture",
  "Photography",
  "Installation",
];

export const methods: Method[] = [
  {
    id: "uzi",
    title: "Uzi (string) art",
    label: "Uzi",
    description:
      "Art made with string and thread, wound, stretched and knotted into pattern, line and form. The string does the drawing.",
    bg: "var(--cream)",
    fg: "var(--ink)",
    heading: "var(--red)",
    pattern: "zig",
    featured: [2, 3, 5, 6],
  },
  {
    id: "printmaking",
    title: "Printmaking",
    label: "Print",
    description:
      "Carved and inked blocks and plates, pressed by hand. Each print is part of a series and every impression is slightly different.",
    bg: "var(--cream-2)",
    fg: "var(--ink)",
    heading: "var(--clay)",
    pattern: "tri",
    featured: [0, 2, 9, 3],
  },
  {
    id: "installations",
    title: "Multimedia installations",
    label: "Install",
    description:
      "Works that fill a space, combining portraits with earth, wood, textiles and thread, made to be walked around and looked into. Honouring ‘Mau Mau’ Heroes is a tribute to the freedom fighters, among them her own grandfathers.",
    bg: "var(--cream)",
    fg: "var(--ink)",
    heading: "var(--umber)",
    pattern: "adire",
    featured: [0],
    shownAt: "Shown at MUUNGANO: Unity in Creativity, The Atkins Gallery, 15 to 26 June 2026.",
  },
  {
    id: "painting",
    title: "Painting",
    label: "Paint",
    description:
      "Painted figures, dancers, landscapes and spray paint portraits, from stark black and white silhouettes to bold colour.",
    bg: "var(--cream-2)",
    fg: "var(--ink)",
    heading: "var(--red)",
    pattern: "mud",
    featured: [9, 6, 0, 11],
  },
  {
    id: "portraiture",
    title: "Portraiture",
    label: "Portrait",
    description:
      "Faces and figures in graphite, charcoal, coloured pencil and mixed media on plaster and fabric, made to capture character as well as likeness.",
    bg: "var(--cream)",
    fg: "var(--ink)",
    heading: "var(--orange-deep)",
    pattern: "dots",
    featured: [3, 6, 11, 13],
  },
  {
    id: "sculpture",
    title: "Sculpture",
    label: "Sculpt",
    description:
      "Figures, creatures and forms in clay, plaster, papier mâché, bark and mixed media, from raised reliefs on canvas to free-standing pieces.",
    bg: "var(--cream-2)",
    fg: "var(--ink)",
    heading: "var(--umber)",
    pattern: "mud",
    featured: [7, 1, 4, 16],
  },
  {
    id: "photography",
    title: "Photography",
    label: "Photo",
    description:
      "Studio portraits, still life, landscapes and alternative processes, including cyanotypes and photo transfers.",
    bg: "var(--cream)",
    fg: "var(--ink)",
    heading: "var(--red)",
    pattern: "zig",
    featured: [2, 8, 12, 5],
  },
  {
    id: "early",
    title: "Early Works 2000–2006",
    label: "Early",
    description:
      "Where the practice began: student works made between 2000 and 2006 while studying at Creative Arts Centre, Nairobi and Kenyatta University, Nairobi.",
    bg: "var(--cream-2)",
    fg: "var(--ink)",
    heading: "var(--clay)",
    pattern: "dots",
    featured: [4, 1, 0, 17],
  },
  {
    id: "misc",
    title: "Miscellaneous artworks",
    label: "Misc",
    description:
      "Pieces that don’t sit neatly elsewhere: a book cover design, mixed media experiments and illustrated scenes.",
    bg: "var(--cream)",
    fg: "var(--ink)",
    heading: "var(--clay)",
    pattern: "kente",
    featured: [2, 4, 6],
  },
];

/** Listed newest first. */
export const exhibitions: Exhibition[] = [
  {
    status: "Past",
    title: "Black at Sussex Conference",
    venue: "Bramley House, University of Sussex",
    dates: "October 2026",
  },
  {
    status: "Past",
    title: "Psychic Tombs: In Between Shores",
    venue: "Racial Justice Network, Leeds University and Bridge Community Centre, Leeds",
    dates: "October 2026",
  },
  { status: "Past", title: "Final Major Project Exhibition: Muungano", venue: "NWSLC", dates: "June 2026" },
  { status: "Past", title: "Hinckley Open: The Art of Music", venue: "The Atkins Gallery", dates: "July 2025" },
  { status: "Past", title: "HND End of Year Exhibition", venue: "NWSLC L2 Exhibition Spaces", dates: "July 2025" },
  {
    status: "Past",
    title: "Nuneaton Festival of Arts",
    venue: "The Atkins Gallery",
    dates: "April 2025",
  },
  { status: "Past", title: "Hinckley Open: HBBC 50 Years", venue: "The Atkins Gallery", dates: "July 2024" },
  {
    status: "Past",
    title: "NFOA Winning Work Exhibition",
    venue: "Nuneaton Museum & Art Gallery",
    dates: "June 2024",
  },
  {
    status: "Past",
    title: "Nuneaton Festival of Arts",
    venue: "The Atkins Gallery",
    dates: "April 2024",
  },
  { status: "Past", title: "This Is Me", venue: "NWSLC College", dates: "July 2023" },
  { status: "Past", title: "Hinckley Open: What Makes a Home", venue: "The Atkins Gallery", dates: "July 2023" },
  { status: "Past", title: "Hinckley Open: Platinum Jubilee", venue: "The Atkins Gallery", dates: "June 2022" },
  {
    status: "Past",
    title: "RAW: Leicester College HNC Photography Exhibition",
    venue: "Leicester Guildhall, Leicester",
    dates: "27 May to 3 June 2016",
  },
];

/** Artist statement for the Mau Mau installation, shown on /work/installations. */
export const installationStatement = {
  title: "Honouring ‘Mau Mau’ Heroes",
  shownAt:
    "Shown at MUUNGANO: Unity in Creativity, the 2026 BA (Hons) Creative Practice Level Six exhibition, The Atkins Gallery, 15 to 26 June 2026.",
  video: "/media/honouring-mau-mau-heroes.mp4",
  paragraphs: [
    "This project honours the Mau Mau Freedom Fighters, members of the Kenya Land and Freedom Army (KLFA), who resisted British colonial rule in Kenya between 1952 and 1963. The movement emerged in response to land theft, forced labour, racial segregation, taxation, political exclusion, cultural suppression, and the denial of African self-determination. Branded as “terrorists” by the colonial administration, the Mau Mau fought for land, freedom, dignity, and justice, living in the forests for 11 years.",
    "This history is deeply personal. My paternal grandfather was a Mau Mau oath giver who spent four years in a detention camp, while my maternal grandfather was forced into hiding for resisting colonial injustice. Their experiences reflect the suffering endured by countless Kikuyu families.",
    "The faces within this installation include known freedom fighters, among them my grandfathers, but they also represent the many unnamed, missing, and forgotten men, women, and children who supported the struggle. Despite their sacrifices, many veterans died in poverty, ignored and punished by the post-independence British loyalist state, set up by the ‘exiting’ British empire.",
    "The materials used are symbolic of Mau Mau demands. Red earth represents stolen ancestral land; Kenyan flag colours signify independence, self-governance, and political rights; charcoal, burlap, wood, and dreadlocks symbolize labour, resilience, resistance, and economic exploitation; while wood and ceremonial references honour my Kikuyu culture and traditions. I used distressed surfaces, reclaimed textiles, and layered imagery to reflect cultural loss, survival, and the recovery of suppressed histories.",
    "This project was created as an educational tool because colonial history remains largely absent from UK school curricula. This absence contributes to historical misunderstanding, racial stereotyping, and the minimization of colonial violence. By encouraging dialogue and critical reflection, the work seeks to challenge dominant narratives and promote a fuller understanding of the human cost of empire.",
    "Above all, this project stands as a tribute to all Mau Mau freedom fighters, known and unknown. Their courage, sacrifice, and determination secured Kenya’s independence and continue to inspire struggles for justice, dignity, and collective freedom today.",
  ],
};
