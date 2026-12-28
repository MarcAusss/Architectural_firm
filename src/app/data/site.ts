export const siteConfig = {
  name: 'GrandArch Design Studio',
  shortName: 'GrandArch',
  email: 'hello@grandarch.studio',
  location: 'Manila, Philippines',
  timezone: 'Asia/Manila',
};

export const projects = [
  {
    id: 1,
    slug: 'project-alpha',
    title: 'Project Alpha',
    location: 'Philippines',
    category: 'Architecture',
    year: '2025',
    scope: 'Architecture and spatial planning',
    status: 'Design study',
    image: '/img/image-1.png',
    gallery: ['/img/image-1.png', '/img/image-2.png', '/img/image-3.png'],
    captions: ['Arrival and primary gathering space', 'Layered thresholds and natural light', 'Interior landscape and material rhythm'],
    summary: 'A residential design study exploring daylight, layered thresholds, and a calm material palette.',
    description: 'The project is organized as a sequence of generous shared spaces and quieter private rooms. Light, planting, and carefully framed views give each area a distinct atmosphere while maintaining a continuous architectural language.',
  },
  {
    id: 2,
    slug: 'project-beta',
    title: 'Project Beta',
    location: 'Philippines',
    category: 'Interior Design',
    year: '2025',
    scope: 'Interior architecture and styling',
    status: 'Design study',
    image: '/img/image.png',
    gallery: ['/img/image.png', '/img/image-4.png', '/img/image-5.png'],
    captions: ['Main living room', 'Material and lighting study', 'Detail and furniture composition'],
    summary: 'An interior study organized around generous gathering spaces, warm finishes, and quiet detail.',
    description: 'A restrained palette of stone, timber, and soft textiles creates an interior that feels composed without becoming formal. Furniture, art, and lighting are treated as part of the architecture.',
  },
  {
    id: 3,
    slug: 'project-gamma',
    title: 'Project Gamma',
    location: 'Philippines',
    category: 'Interior Design',
    year: '2025',
    scope: 'Interior architecture and visualization',
    status: 'Concept design',
    image: '/img/image-3.png',
    gallery: ['/img/image-3.png', '/img/image-2.png', '/img/image-1.png'],
    captions: ['Garden room and lounge', 'Filtered daylight', 'Primary social space'],
    summary: 'A light-filled hospitality concept where planting and structure shape a relaxed atmosphere.',
    description: 'Curved structural elements and dense planting soften the boundaries between interior and landscape. The result is an informal, adaptable environment shaped by daylight throughout the day.',
  },
];

export const services = [
  { title: 'Architecture', description: 'Thoughtful environments shaped around context, climate, and people.' },
  { title: 'Interior Design', description: 'Material-led interiors with warmth, clarity, and enduring character.' },
  { title: 'Master Planning', description: 'Resilient plans balancing built form, landscape, movement, and growth.' },
  { title: 'Design and Build', description: 'A seamless process from early concept through on-site delivery.' },
  { title: 'Architectural Visualization', description: 'Atmospheric imagery that communicates unbuilt projects.' },
];

export const journalPosts = [
  { slug: 'designing-with-daylight', title: 'Designing with daylight', category: 'Studio Notes', date: 'March 10, 2025', image: '/img/image-3.png', excerpt: 'How orientation, shade, and material reflection turn natural light into an architectural material.', body: ['Daylight is considered from the first plan rather than added as a finishing effect. Orientation establishes where light enters, while overhangs, planting, and deeper thresholds determine its intensity through the day.', 'Material choices shape that light in different ways. Pale, matte surfaces distribute it quietly; timber and textured finishes bring warmth and shadow. The aim is not maximum brightness, but a useful rhythm of illumination, shade, and rest.', 'Careful openings can also reduce reliance on artificial lighting while framing views and supporting natural ventilation. These decisions allow comfort, atmosphere, and energy awareness to work together.'] },
  { slug: 'a-quieter-material-palette', title: 'A quieter material palette', category: 'Materials', date: 'March 18, 2025', image: '/img/image-4.png', excerpt: 'A study in timber, stone, and soft neutral finishes designed to age with grace.', body: ['A restrained palette gives architecture room to be experienced through proportion, texture, and light. Fewer materials do not mean fewer ideas; each selection carries more responsibility.', 'Timber can introduce warmth, stone can provide visual weight, and soft neutral finishes can connect different rooms without making them identical. Junctions between materials are treated as carefully as the surfaces themselves.', 'Durability matters as much as first impressions. Materials should suit their climate, use, maintenance requirements, and the way they will develop character over time.'] },
  { slug: 'between-house-and-garden', title: 'Between house and garden', category: 'Ideas', date: 'March 24, 2025', image: '/img/image-5.png', excerpt: 'Thresholds, courtyards, and planted rooms that dissolve the boundary between inside and out.', body: ['The transition between interior and landscape can be a room in its own right. Covered terraces, shaded courts, and operable walls allow daily life to expand and contract with weather and occasion.', 'These in-between spaces can soften heat and glare before they reach the interior. They also create privacy without complete enclosure and bring planting into the experience of moving through a home.', 'When structure, drainage, shade, and planting are considered together, the boundary between house and garden becomes deliberate rather than decorative.'] },
  { slug: 'the-value-of-the-model', title: 'The value of the model', category: 'Process', date: 'April 2, 2025', image: '/img/image 16.png', excerpt: 'Why physical models remain one of the clearest ways to understand proportion, sequence, and light.', body: ['A physical model reveals relationships that can be difficult to understand in drawings alone. It makes scale, mass, distance, and the sequence between spaces immediately visible.', 'Models are useful because they invite questions. Roof forms can be tested, openings adjusted, and competing ideas compared without treating an early decision as final.', 'Digital tools add precision and speed, but the directness of a model remains valuable. Together, physical and digital studies create a clearer basis for discussion and design decisions.'] },
];
