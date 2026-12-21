/**
 * Server-side dessert data model for Four Laban.
 */
export const DESSERT_CATEGORIES = [
  'All',
  'Qashtouta',
  'Kunafa Bowls',
  'Twin Sauces',
];

export const desserts = [
  {
    id: 'tri-flavor-qashtouta',
    name: 'Tri-Flavor Qashtouta',
    category: 'Qashtouta',
    price: '₹260',
    description:
      'Signature milk-soaked sponge crowned with fresh ashta cream, crisp golden kunafa, and our tri-flavor pistachio, white chocolate, and hazelnut drizzle.',
    servingNote: 'Served chilled · Signature Four Laban layered cup',
    image: '/images/qashtutah-pistachio.jpg',
    tags: ['Pistachio', 'Ashta Cream', 'Signature'],
    layers: [
      'Milk-soaked Qashtouta sponge base',
      'Silky fresh ashta clotted cream',
      'Golden toasted kataifi kunafa layer',
      'Pistachio, white & hazelnut chocolate finish',
    ],
  },
  {
    id: 'creme-de-la-creme-qashtouta',
    name: 'Crème de la Crème Qashtouta',
    category: 'Qashtouta',
    price: '₹230',
    description:
      'Saffron-kissed milk sponge tucked beneath cloud-whipped ivory ashta cream and crisp caramelized pastry shards.',
    servingNote: 'Served chilled · Light, airy dairy finish',
    image: '/images/cream-de-la-cream.jpg',
    tags: ['Saffron Milk', 'Double Cream', 'Classic'],
    layers: [
      'Saffron-milk soaked Qashtouta sponge',
      'Fluffy whipped ivory ashta cream',
      'Crisp golden caramelized pastry shards',
      'Subtle aromatic saffron strands',
    ],
  },
  {
    id: 'biscoff-kunafa-bowl',
    name: 'Lotus Biscoff Kunafa Bowl',
    category: 'Kunafa Bowls',
    price: '₹270',
    description:
      'Generous golden toasted kataifi ribbons layered with chilled cream, soft soaked sponge, and spiced caramelized Lotus Biscoff crumble.',
    servingNote: 'Served chilled · Enduring crunch in every bite',
    image: '/images/salankatia-biscoff.jpg',
    tags: ['Crisp Kunafa', 'Lotus Biscoff', 'Bestseller'],
    layers: [
      'Tender milk-infused sponge base',
      'Cool lightly sweetened ashta cream',
      'Butter-toasted golden kataifi kunafa',
      'Caramelized Biscoff ribbon & biscuit crumb',
    ],
  },
  {
    id: 'nutella-kunafa-bowl',
    name: 'Hazelnut Nutella Kunafa Bowl',
    category: 'Kunafa Bowls',
    price: '₹280',
    description:
      'Crisp butter-toasted kunafa threads paired with airy chilled milk mousse, glossy hazelnut milk chocolate, and roasted whole hazelnuts.',
    servingNote: 'Served chilled · Rich yet remarkably balanced',
    image: '/images/kabsa-nutella.jpg',
    tags: ['Hazelnut', 'Milk Chocolate', 'Crisp Kataifi'],
    layers: [
      'Velvety hazelnut milk chocolate base',
      'Toasted golden kataifi kunafa layer',
      'Chilled airy laban milk mousse',
      'Chocolate swirl & roasted hazelnuts',
    ],
  },
  {
    id: 'mango-cream-twin',
    name: 'Alphonso Mango Twin Sauce',
    category: 'Twin Sauces',
    price: '₹250',
    description:
      'Dual pours of velvety saffron-sweet Alphonso mango purée and chilled sweet cream over silky rice pudding, crisp kunafa, and diced ripe mango.',
    servingNote: 'Served chilled · Seasonal Alphonso harvest',
    image: '/images/koshary-mango.jpg',
    tags: ['Alphonso Mango', 'Sweet Cream', 'Seasonal'],
    layers: [
      'Slow-simmered chilled rice pudding',
      'Crisp golden toasted kunafa layer',
      'Twin pour: mango purée & fresh cream',
      'Glossy fresh diced golden mango crown',
    ],
  },
  {
    id: 'blueberry-milk-twin',
    name: 'Blueberry Laban Twin Sauce',
    category: 'Twin Sauces',
    price: '₹270',
    description:
      'Harmonized twin ribbons of glossy blueberry compote and cool cultured laban cream finished with crisp toasted kunafa and fresh berries.',
    servingNote: 'Served chilled · Bright, gently tart balance',
    image: '/images/berry-cloud.jpg',
    tags: ['Blueberry Compote', 'Laban Cream', 'Refreshing'],
    layers: [
      'Chilled silky cultured laban cream',
      'Twin ribbon: blueberry & sweet cream',
      'Golden toasted kataifi kunafa crown',
      'Fresh plump whole blueberries',
    ],
  },
];

export function findDesserts(category = 'All') {
  if (!category || category === 'All') {
    return desserts;
  }
  return desserts.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );
}

export function findDessertById(id) {
  return desserts.find((item) => item.id === id) || null;
}
