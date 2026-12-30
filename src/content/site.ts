export const site = {
  studio: "Art Expressions Sarojini",
  artist: "Sarojini Datta",
  instagram: "https://instagram.com/artexpressionsarojini",
  instagramHandle: "@artexpressionsarojini",
  whatsappDisplay: "83760 60537",
  whatsappE164: "918376060537",
  quote:
    "For me, painting is a way of pausing, observing and translating what I see and feel onto the canvas—turning moments of beauty into something lasting.",
  partner: {
    name: "InBidz",
    label: "Partner Studio",
    url: "https://inbidz.org",
    mark: "/life/inbidz-mark.png",
    line: "Art Expressions Sarojini is an InBidz Partner Studio.",
  },
  nav: [
    { to: "/works", label: "Works" },
    { to: "/about", label: "About" },
    { to: "/commissions", label: "Commissions" },
    { to: "/workshops", label: "Workshops" },
    { to: "/enquire", label: "Enquire" },
  ],
} as const;

export const copy = {
  home: {
    headline: "Moments of beauty, held in paint.",
    subhead:
      "Everyday landscapes, changing weather, and quiet places — in watercolour, acrylic, and encaustic.",
    about:
      "Sarojini Datta paints from observation, reflection, and feeling. Her work is rooted in realism, and it also opens into intuitive form. She sells original paintings, accepts commissions, and holds workshops at her home studio.",
    offers: [
      {
        title: "Original works",
        text: "Paintings available to enquire.",
        to: "/works",
        image: "/art/kingfisher.jpg",
      },
      {
        title: "Commissions",
        text: "A work made for a person, a place, or a room.",
        to: "/commissions",
        image: "/art/temple-sculpture.jpg",
      },
      {
        title: "Workshops",
        text: "Painting sessions at Art Expressions Sarojini, with visiting artists from time to time.",
        to: "/workshops",
        image: "/life/plein-air.jpg",
      },
    ],
    corridor: ["A walk through", "the studio."],
    corridorWorks: [
      "rajasthani-man",
      "temple-dancer",
      "autumn-bridge",
      "abstract-wave",
      "girl-with-toys",
      "woman-reading",
      "smiling-man",
      "flower-boat",
      "fire-horizon",
    ],
    mediums: [
      { medium: "Watercolour", image: "/art/water-lilies.jpg" },
      { medium: "Acrylic", image: "/art/pattachitra-women.jpg" },
      { medium: "Encaustic", image: "/art/fire-horizon.jpg" },
    ],
    stats: [
      { value: 16, suffix: "", label: "Age at first solo show" },
      { value: 40, suffix: "+", label: "Workshops & exhibitions" },
      { value: 6, suffix: "", label: "Awards & honours" },
    ],
    places: "Fabriano · Bologna · Chicago · Oman · Dubai",
    studioTitle: "The studio",
    cta: { eyebrow: "Enquire only", lines: ["Write to", "Art Expressions Sarojini."] },
  },
  works: {
    title: "Works",
    intro:
      "Original paintings by Sarojini Datta. Each work is enquire-only. Message the studio for availability.",
    series: {
      eyebrow: "Series · Encaustic",
      title: "Elemental Awakenings",
      text: [
        "Nature is never still. It moves in cycles, in breaths, in quiet shifts of life and shadow. In Elemental Awakenings, the artist explores the subtle ways the elements speak through colour, rhythm, and fluid motion of form.",
        "It is an exploration of the energy, movement, and transformation of the natural elements through colour, texture, and gesture. I hope each painting invites the viewer to pause, to feel, and to recognise the familiar yet unspoken presence of the elements within and around us.",
      ],
    },
  },
  about: {
    title: "Sarojini Datta",
    lead: "Sarojini Datta is a visual artist whose work explores the poetry of everyday landscapes, changing weather, and spaces of quiet reflection. She paints rain-washed streets, temple architecture, tranquil waters, open fields, and scenes drawn from memory and observation.",
    practice:
      "Rooted in realism, she also explores intuitive and expressive forms in acrylic, watercolour, and encaustic. Her practice rests on observation, reflection, and emotional connection.",
    early:
      "Her first solo exhibition was at the age of 16, at Triveni Kala Sangam, New Delhi. She holds a degree in Psychology from Lady Shri Ram College, Delhi, and a B.Ed.",
    travel:
      "She has taken part in 40+ workshops and exhibitions in India and abroad. Her work and participation extend to Fabriano and Bologna, Chicago, Oman, and Dubai. She has attended international art workshops in Patras, Greece, as well as Italy, Turkey, and Vietnam.",
    studio:
      "Art Expressions Sarojini is run from her home. She holds workshops there from time to time, and invites other artists to give demonstrations.",
    awards: [
      "Special Jury Award, Artathon",
      "Gold Award, Kreative Minds",
      "Most Versatile Artist Award, Opus",
      "Legend Award, Astitva",
      "Honourable Mention Award, IWS Singapore",
      "Bharatiya Sewa Ratna Samman, AGNIPATH — Artists’ Group for National Interest in Peaceful Action for Harmony",
    ],
  },
  commissions: {
    title: "A painting made for you.",
    body: "Sarojini Datta accepts commissioned works. A commission may begin with a place, a portrait, a memory, or a room that needs its own painting.",
    steps: [
      "Send the idea on WhatsApp.",
      "Share size, references, and the feeling you want the painting to hold.",
      "The studio confirms medium, time, and fee.",
      "The finished work is prepared for the wall.",
    ],
  },
  workshops: {
    title: "Paint at the studio.",
    body: "Art Expressions Sarojini holds workshops from time to time at the home studio. Sarojini conducts the sessions, and visiting artists are invited to give demonstrations.",
    detail:
      "Workshops are for people who want to look closely and paint: landscape, watercolour, and the quieter work of observation.",
    note: "Dates and fees are shared on enquiry.",
  },
  enquire: {
    title: "Write to Art Expressions Sarojini.",
    intro:
      "Every message opens WhatsApp with the studio name, so the enquiry is known to come from this website.",
  },
} as const;

export const messages = {
  general: `Hello Art Expressions Sarojini,
I am writing from the Art Expressions Sarojini website.
I would like to know more about Sarojini Datta’s work.`,
  artwork: (title: string) => `Hello Art Expressions Sarojini,
I am writing from the Art Expressions Sarojini website.
I would like to enquire about the painting “${title}” by Sarojini Datta.
Please share availability and details.`,
  artworkShort: (title: string) => `Hello Art Expressions Sarojini,
I am writing from the Art Expressions Sarojini website.
I am interested in “${title}” by Sarojini Datta.
Please let me know if this original work is available.`,
  commission: `Hello Art Expressions Sarojini,
I am writing from the Art Expressions Sarojini website.
I would like to commission a painting by Sarojini Datta.
I can share the subject, size, and reference images.`,
  workshop: `Hello Art Expressions Sarojini,
I am writing from the Art Expressions Sarojini website.
I would like to know about upcoming workshops at the studio.
Please share dates and details.`,
  demo: `Hello Art Expressions Sarojini,
I am writing from the Art Expressions Sarojini website.
I would like to know about studio workshops and artist demonstrations.`,
  painting: `Hello Art Expressions Sarojini,
I am writing from the Art Expressions Sarojini website.
I would like to enquire about a painting by Sarojini Datta.
Please share availability and details.`,
} as const;
