export type Medium = "Watercolour" | "Acrylic" | "Encaustic";

export type Work = {
  slug: string;
  title: string;
  medium: Medium;
  image: string;
  alt: string;
  year?: string;
  featured?: boolean;
};

export const works: Work[] = [
  {
    slug: "lotus-pond",
    title: "Lotus pond",
    medium: "Watercolour",
    image: "/art/lotus-pond.jpg",
    alt: "Lotus pond, watercolour by Sarojini Datta",
    year: "2025",
    featured: true,
  },
  {
    slug: "kingfisher",
    title: "Kingfisher",
    medium: "Watercolour",
    image: "/art/kingfisher.jpg",
    alt: "Kingfisher, watercolour by Sarojini Datta",
    year: "2025",
    featured: true,
  },
  {
    slug: "girl-with-toys",
    title: "Girl with toys",
    medium: "Watercolour",
    image: "/art/girl-with-toys.jpg",
    alt: "Girl with toys, watercolour by Sarojini Datta",
    featured: true,
  },
  {
    slug: "temple-sculpture",
    title: "Temple sculpture",
    medium: "Watercolour",
    image: "/art/temple-sculpture.jpg",
    alt: "Temple sculpture, watercolour by Sarojini Datta",
  },
  {
    slug: "sedona-red-rocks",
    title: "Sedona red rocks",
    medium: "Watercolour",
    image: "/art/sedona-red-rocks.jpg",
    alt: "Sedona red rocks, watercolour by Sarojini Datta",
    year: "2020",
    featured: true,
  },
  {
    slug: "autumn-bridge",
    title: "Autumn bridge",
    medium: "Watercolour",
    image: "/art/autumn-bridge.jpg",
    alt: "Autumn bridge, watercolour by Sarojini Datta",
    featured: true,
  },
  {
    slug: "flower-boat",
    title: "Flower boat on green water",
    medium: "Watercolour",
    image: "/art/flower-boat.jpg",
    alt: "Flower boat on green water, watercolour by Sarojini Datta",
    year: "2022",
  },
  {
    slug: "lily-pads",
    title: "Lily pads",
    medium: "Watercolour",
    image: "/art/lily-pads.jpg",
    alt: "Lily pads, watercolour by Sarojini Datta",
    year: "2025",
  },
  {
    slug: "water-lilies",
    title: "Lilies and lily pads",
    medium: "Watercolour",
    image: "/art/water-lilies.jpg",
    alt: "Lilies and lily pads, watercolour by Sarojini Datta",
    year: "2025",
  },
  {
    slug: "swallows-sunflowers",
    title: "Swallows and sunflowers",
    medium: "Watercolour",
    image: "/art/swallows-sunflowers.jpg",
    alt: "Swallows and sunflowers, watercolour by Sarojini Datta",
  },
  {
    slug: "kingfishers-stone",
    title: "Kingfishers and a stone wall",
    medium: "Watercolour",
    image: "/art/kingfishers-stone.jpg",
    alt: "Kingfishers and a stone wall, watercolour by Sarojini Datta",
  },
  {
    slug: "woman-reading",
    title: "Woman reading",
    medium: "Watercolour",
    image: "/art/woman-reading.jpg",
    alt: "Woman reading, watercolour by Sarojini Datta",
    year: "2024",
  },
  {
    slug: "brown-hat",
    title: "Portrait in a brown hat",
    medium: "Watercolour",
    image: "/art/brown-hat.jpg",
    alt: "Portrait in a brown hat, watercolour by Sarojini Datta",
  },
  {
    slug: "temple-dancer",
    title: "Dancer in a temple doorway",
    medium: "Watercolour",
    image: "/art/temple-dancer.jpg",
    alt: "Dancer in a temple doorway, watercolour by Sarojini Datta",
    year: "2024",
  },
  {
    slug: "moroccan-door",
    title: "Blue Moroccan door with butterflies",
    medium: "Acrylic",
    image: "/art/moroccan-door.jpg",
    alt: "Blue Moroccan door with butterflies, acrylic by Sarojini Datta",
    featured: true,
  },
  {
    slug: "rajasthani-man",
    title: "Rajasthani man with a turban",
    medium: "Acrylic",
    image: "/art/rajasthani-man.jpg",
    alt: "Rajasthani man with a turban, acrylic by Sarojini Datta",
    year: "2017",
    featured: true,
  },
  {
    slug: "pattachitra-women",
    title: "Two women at a Pattachitra centre",
    medium: "Acrylic",
    image: "/art/pattachitra-women.jpg",
    alt: "Two women at a Pattachitra centre, acrylic by Sarojini Datta",
  },
  {
    slug: "blue-courtyard",
    title: "Blue courtyard with birds",
    medium: "Acrylic",
    image: "/art/blue-courtyard.jpg",
    alt: "Blue courtyard with birds, architectural study by Sarojini Datta",
  },
  {
    slug: "seated-man",
    title: "Seated man by temple steps",
    medium: "Acrylic",
    image: "/art/seated-man.jpg",
    alt: "Seated man by temple steps, painting by Sarojini Datta",
  },
  {
    slug: "smiling-man",
    title: "Smiling man in a pink turban",
    medium: "Acrylic",
    image: "/art/smiling-man.jpg",
    alt: "Smiling man in a pink turban, painting by Sarojini Datta",
    year: "2017",
  },
  {
    slug: "abstract-wave",
    title: "Abstract wave",
    medium: "Encaustic",
    image: "/art/abstract-wave.jpg",
    alt: "Abstract wave, encaustic by Sarojini Datta",
    featured: true,
  },
  {
    slug: "flame",
    title: "Flame",
    medium: "Encaustic",
    image: "/art/flame.jpg",
    alt: "Flame, encaustic by Sarojini Datta",
    featured: true,
  },
  {
    slug: "orange-abstract",
    title: "Orange abstract",
    medium: "Encaustic",
    image: "/art/orange-abstract.jpg",
    alt: "Orange abstract, encaustic by Sarojini Datta",
  },
  {
    slug: "landscape",
    title: "Landscape",
    medium: "Encaustic",
    image: "/art/landscape.jpg",
    alt: "Landscape, encaustic by Sarojini Datta",
  },
  {
    slug: "evening-field",
    title: "Evening field",
    medium: "Encaustic",
    image: "/art/evening-field.jpg",
    alt: "Evening field, encaustic by Sarojini Datta",
  },
  {
    slug: "fire-horizon",
    title: "Fire over the horizon",
    medium: "Encaustic",
    image: "/art/fire-horizon.jpg",
    alt: "Fire over the horizon, encaustic by Sarojini Datta",
  },
];

export const mediums: Array<Medium | "All"> = [
  "All",
  "Watercolour",
  "Acrylic",
  "Encaustic",
];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}
