export type ProjectCategory = 'Residential' | 'Public' | 'Concept';

export interface ArchitecturalProject {
  id: string;
  index: string;
  title: string;
  location: string;
  year: string;
  category: ProjectCategory;
  area: string;
  status: string;
  summary: string;
  narrative: string[];
  materials: string[];
  leadArchitect: string;
  coordinates: string;
  image?: string;
  featured: boolean;
  planVariant: 'courtyard' | 'tower' | 'cantilever' | 'pavilion' | 'atrium' | 'monolith';
}

export interface StudioDispatch {
  id: string;
  date: string;
  category: string;
  title: string;
  location: string;
  excerpt: string;
}

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_minimalist_concrete_pavilion_1796484437435.jpg',
  footer: '/src/assets/images/footer_monochrome_concrete_shadow_1796484438744.jpg',
};

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: 'silent-villa',
    index: '01',
    title: 'Silent Villa',
    location: 'Kyoto, Japan',
    year: '2023',
    category: 'Residential',
    area: '410 m²',
    status: 'Completed',
    summary:
      'A minimalist concrete residence designed to capture the changing shadows of the surrounding bamboo forest. A study in negative space.',
    narrative: [
      'Set at the edge of an old-growth bamboo grove north of Kyoto, Silent Villa is organized around a still reflecting basin that doubles the vertical rhythm of the surrounding canopy.',
      'Board-formed concrete walls cast in Japanese cedar planks absorb morning mist and register shifting afternoon shadows like a slow sundial, while recessed bronze-anodized glazing dissolves the boundary between library and garden.',
    ],
    materials: ['Board-Formed Concrete', 'Charred Hinoki Timber', 'Basalt Stone', 'Low-Iron Glass'],
    leadArchitect: 'Henrik Solberg',
    coordinates: '35.0116° N, 135.7681° E',
    image: '/src/assets/images/project_silent_villa_kyoto_1796484437436.jpg',
    featured: true,
    planVariant: 'courtyard',
  },
  {
    id: 'vertical-farm',
    index: '02',
    title: 'Vertical Farm',
    location: 'Berlin, Germany',
    year: '2024',
    category: 'Public',
    area: '3,850 m²',
    status: 'Completed',
    summary:
      'Adaptive reuse of a brutalist bunker into a sustainable vertical farm and communal living space.',
    narrative: [
      'Rather than demolishing a heavy reinforced concrete structure in Kreuzberg, our intervention carves deep daylight shafts through three structural bays to introduce passive ventilation and public botanical terraces.',
      'Hydroponic cultivation racks occupy the thermal core, while perimeter workspaces, a neighborhood kitchen, and exhibition galleries wrap the building in living greenery.',
    ],
    materials: ['Reclaimed Concrete', 'Galvanized Steel', 'Triple-Glazed Curtain Wall', 'Perforated Aluminum'],
    leadArchitect: 'Maya Lindqvist',
    coordinates: '52.4995° N, 13.4036° E',
    image: '/src/assets/images/project_vertical_farm_berlin_1796484437840.jpg',
    featured: true,
    planVariant: 'tower',
  },
  {
    id: 'nordic-cliff',
    index: '03',
    title: 'Nordic Cliff',
    location: 'Reykjavik, Iceland',
    year: '2025',
    category: 'Concept',
    area: '290 m²',
    status: 'In Development',
    summary:
      'A glass and steel structure cantilevered over the volcanic landscape. Blurring the line between shelter and exposure.',
    narrative: [
      'Anchored into fractured basalt bedrock forty meters above the North Atlantic, Nordic Cliff reduces its ground footprint to two structural steel piers.',
      'The pitched blackened steel shell echoes traditional Icelandic boathouses while projecting an unobstructed viewing platform directly into ocean mist and winter light.',
    ],
    materials: ['Weathering Blackened Steel', 'Structural Triple Glass', 'Honed Basalt', 'Oiled Douglas Fir'],
    leadArchitect: 'Henrik Solberg',
    coordinates: '64.1466° N, 21.9426° W',
    image: '/src/assets/images/project_nordic_cliff_iceland_1796484438946.jpg',
    featured: true,
    planVariant: 'cantilever',
  },
  {
    id: 'fjord-listening-pavilion',
    index: '04',
    title: 'Fjord Listening Pavilion',
    location: 'Aurland, Norway',
    year: '2024',
    category: 'Public',
    area: '185 m²',
    status: 'Completed',
    summary:
      'An acoustic timber shelter framed into steep slate terrain for solitary listening and seasonal chamber recitals.',
    narrative: [
      'Constructed exclusively with dry-stacked local slate and cross-laminated spruce panels, the pavilion opens toward the fjord with a single horizontal aperture tuned to water resonance.',
    ],
    materials: ['Local Slate', 'Cross-Laminated Spruce', 'Brushed Brass'],
    leadArchitect: 'Soren Bakke',
    coordinates: '60.9052° N, 7.1895° E',
    featured: false,
    planVariant: 'pavilion',
  },
  {
    id: 'hudson-archive-house',
    index: '05',
    title: 'Hudson Archive House',
    location: 'Beacon, New York',
    year: '2023',
    category: 'Residential',
    area: '520 m²',
    status: 'Completed',
    summary:
      'A private monograph library and artist residence organized around an illuminated central lightwell.',
    narrative: [
      'Designed to house four thousand rare architectural volumes alongside living quarters, the residence separates climate-controlled shelving within a monolithic lime-washed masonry core.',
    ],
    materials: ['Lime-Washed Brick', 'White Oak', 'Poured Terrazzo'],
    leadArchitect: 'Claire Vance',
    coordinates: '41.5048° N, 73.9696° W',
    featured: false,
    planVariant: 'atrium',
  },
  {
    id: 'tidal-observatory',
    index: '06',
    title: 'Tidal Observatory',
    location: 'Lofoten, Norway',
    year: '2026',
    category: 'Concept',
    area: '340 m²',
    status: 'Competition Finalist',
    summary:
      'A marine research station partially submerged at high tide, measuring coastal erosion and polar twilight.',
    narrative: [
      'Twin concrete caissons anchor a coastal walkway that submerges twice daily, leaving a dry upper studio accessible via elevated steel truss.',
    ],
    materials: ['Marine-Grade Concrete', 'Anodized Aluminum', 'Laminated Glass'],
    leadArchitect: 'Maya Lindqvist',
    coordinates: '68.2086° N, 13.8832° E',
    featured: false,
    planVariant: 'monolith',
  },
];

export const STUDIO_DISPATCHES: StudioDispatch[] = [
  {
    id: 'venice-monograph',
    date: 'October 2026',
    category: 'Exhibition',
    title: 'Quiet Lines: Material Restraint in Northern Climates',
    location: 'Oslo Architecture Triennale',
    excerpt:
      'Exhibition of 1:20 cast-plaster sectional models examining thermal mass, shadow depth, and adaptive concrete reuse.',
  },
  {
    id: 'kyoto-award',
    date: 'July 2026',
    category: 'Recognition',
    title: 'Silent Villa Shortlisted for Nordic–East Asia Residential Prize',
    location: 'Kyoto / Copenhagen',
    excerpt:
      'Jury citation highlighted the continuous timber-concrete threshold and zero-grade stormwater reflection basin.',
  },
  {
    id: 'columbia-lecture',
    date: 'March 2026',
    category: 'Lecture',
    title: 'Form Follows Fiction: Narrative as Structural Drawing',
    location: 'New York, NY',
    excerpt:
      'Partners Henrik Solberg and Claire Vance presented recent site drawings and coastal studies at Avery Hall.',
  },
];
