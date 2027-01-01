// Pitch copy. Confirm credits, project titles, roles, image rights and contact details before launch.
export const contact = { phone: '+639569826829', messenger: 'https://www.messenger.com/e2ee/t/1712254559970679' }
export const projects = [
  {
    id: 5,
    slug: 'eaves-house',
    name: 'Eaves House',
    category: 'Residential',
    alt: 'Low gabled home with timber cladding and a garden terrace at dusk',
    text: 'A single roof reaches past the glass to shelter a garden terrace. From the entry steps, the line of the canopy draws the eye across the living room and out to the trees.',
    detail:
      'Vertical timber boards meet dark stone at the corners. As daylight fades, recessed lighting picks out the warmth of the wood beneath the eaves.'
  },
  {
    id: 3,
    slug: 'palm-house',
    name: 'Palm House',
    category: 'Residential',
    alt: 'Two-storey family house with a broad covered porch and palms',
    text: 'A generous porch gives the family a place to sit together at the end of the day. Its roof wraps around the corner to meet the carport, keeping the walk to the front door under cover.',
    detail:
      'Tall windows and a narrow panel of timber break up the white upper floor. Two offset roof planes give the house a distinctive silhouette among the palms.'
  },
  {
    id: 4,
    slug: 'yokohama',
    name: 'Yokohama Service Bay',
    category: 'Commercial',
    alt: 'Illuminated red and black automotive storefront with two open vehicle bays',
    text: 'Two open bays face the road beneath a continuous sign. The left bay frames a view through the building, while the brighter enclosure on the right brings the service area into focus.',
    detail:
      'At night the red fascia casts a long reflection across the forecourt. Low lights trace the planting beds along the vehicle approach.'
  },
  {
    id: 2,
    slug: 'lantern-house',
    name: 'Lantern House',
    category: 'Residential',
    photo: true,
    alt: 'Night photograph of a low modern residence with illuminated floating steps',
    text: 'Light marks the edges of the entrance, from the underside of a broad concrete step to the fine line around the porch roof. The terrace becomes an outdoor room after dark.',
    detail:
      'Two narrow screens frame the seating area. Their dark vertical lines stand out against the warm ceiling and the softly lit interior beyond.'
  },
  {
    id: 6,
    slug: 'christological-baptist-church',
    name: 'Christological Baptist Church',
    category: 'Community',
    photo: true,
    location: 'Ballesteros, Cagayan',
    alt: 'Glass-fronted Christological Baptist Church in Ballesteros, Cagayan',
    text: 'A steep gable frames the entrance to this church in Ballesteros. Its glazed front reflects the sky and nearby palms, with timber doors at the center of the composition.',
    detail:
      'The roof extends beyond the front wall, creating a sheltered threshold. Warm downlights draw attention to the entrance as evening services approach.'
  },
  {
    id: 9,
    slug: 'commerce-building',
    name: 'Commerce Building',
    category: 'Commercial',
    alt: 'Two-storey commercial facade with shuttered bays under a slender canopy',
    text: 'A slim canopy runs across the full width of the ground floor. Above it, three sets of windows establish a steady rhythm, anchored at one end by a taller timber-clad volume.',
    detail:
      'The dark frames of the windows and the fine canopy supports give the frontage a lighter edge above the broad loading doors.'
  },
  {
    id: 7,
    slug: 'queen-lucenas',
    name: 'Queen Lucena’s Farm and Resort',
    category: 'Hospitality',
    photo: true,
    alt: 'Open-sided resort pavilion beneath a wide white roof',
    text: 'The pavilion opens on three sides, preserving views through the building to the landscape. Wide steps and low planters soften the transition from the grounds to the hall.',
    detail:
      'The roof extends well beyond the columns, shading the perimeter while leaving space for air to move through the gathering area.'
  },
  {
    id: 1,
    slug: 'gallery-apartments',
    name: 'Gallery Apartments',
    category: 'Residential',
    alt: 'Apartment concept with an exterior stair and a continuous upper walkway',
    text: 'An open stair climbs from the forecourt to a shared balcony. The walkway turns the corner and runs along the upper floor, linking a series of individual entrances.',
    detail:
      'The dark railing makes the route through the building easy to read from outside. A deep roof shelters the upper walkway.'
  },
  {
    id: 8,
    slug: 'outdoor-pool',
    name: 'Outdoor Pool',
    category: 'Hospitality',
    photo: true,
    alt: 'Blue outdoor swimming pool with a raised edge and a distant line of trees',
    text: 'A long blue edge divides the water into two horizontal planes. From the deck, the pool stretches across the view toward the tree line.',
    detail:
      'Pale coping defines the foreground. Beyond the water, a low open fence keeps the horizon in view.'
  }
]
export const imageURL = id =>
  '/images/' + id + ([3, 5].includes(id) ? '.jpg' : '.webp')
export const services = [
  [
    'Architectural design',
    'From the first sketch to the shape of the roof, we develop a design around the site, the brief and the people who will use the building.'
  ],
  [
    'Space planning',
    'We test how rooms connect, where furniture fits and how people move through the day. Floor plans make those choices easy to compare.'
  ],
  [
    '3D visualization',
    'Exterior and interior views let you compare materials, proportions and lighting before making decisions on site.'
  ],
  [
    'Design documentation',
    'Plans, elevations, sections and details communicate the design to the people who will build it.'
  ]
]
export const steps = [
  [
    'Listen',
    'Tell us what you want to build, where it will stand and how much you plan to spend.'
  ],
  [
    'Explore',
    'We study the site and sketch options for the layout, daylight and outdoor spaces.'
  ],
  [
    'Refine',
    'We review drawings and visualizations with you, adjusting the design room by room.'
  ],
  [
    'Document',
    'We translate the agreed design into drawings and review the next steps with you.'
  ]
]
