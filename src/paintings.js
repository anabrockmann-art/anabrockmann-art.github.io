export const paintings = [
  { id: 'los-cisnes-de-carmen', title: 'Los cisnes de Carmen', size: null, description: 'White wings sweep across deep blue water, scattering flecks of foam.' },
  { id: 'la-fuente-de-tenan', title: 'la fuente de Tenan', size: null, description: 'Pink water lilies dot a green pond, divided by a shimmer of pale blue.' },
  { id: 'tulips', title: 'Tulips', size: null, description: 'Red tulips fan out from a tall glass vase. A few petals rest on the dark tabletop.' },
  { id: 'terracotta-study', title: 'Terracotta Study', size: null, description: 'A clay pot of red flowers catches a shaft of light on warm terracotta tiles.' },
  { id: 'equi', title: 'Equi', size: null, description: 'Two pale horses lean together against a soft ground of blue, ochre, and rust.', sold: true }
].map(work => ({ ...work, preview: import.meta.env.BASE_URL + 'paintings/previews/' + work.id + '.webp', image: import.meta.env.BASE_URL + 'paintings/' + work.id + '.jpg' }))
