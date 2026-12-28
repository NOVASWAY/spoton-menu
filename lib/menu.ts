export type CategoryKey = 'b' | 'm' | 's' | 'd'

export type Dish = {
  name: string
  /** Price in KSh, already formatted for display (e.g. "150 / 200"). */
  price: string
  desc?: string
}

export type Plate = {
  name: string
  plain: string
  withSide: string
  friesPilau?: string
  /** What the plate is served with, e.g. "rice, chapati, ugali or mukimo". */
  side: string
}

export type SectionImage = {
  src: string
  alt: string
}

export type Section = {
  id: string
  title: string
  category: CategoryKey
  image: SectionImage
  dishes?: Dish[]
  plates?: Plate[]
}

export type Category = {
  key: CategoryKey
  /** Label used on wider screens. */
  tab: string
  /** Shorter label so all four tabs fit on a phone. */
  shortTab: string
  hero: {
    image: string
    alt: string
    title: string
    blurb: string
  }
}

export const categories: Category[] = [
  {
    key: 'b',
    tab: 'Breakfast',
    shortTab: 'Breakfast',
    hero: {
      image: '/images/menu/hero-breakfast.webp',
      alt: 'Milky chai, a plate of mandazi, fried eggs, sausages and toast on a wooden breakfast table',
      title: 'Breakfast',
      blurb: 'Chai, mandazi, eggs and uji power — served every morning until 11 am.',
    },
  },
  {
    key: 'm',
    tab: 'Lunch & dinner',
    shortTab: 'Lunch',
    hero: {
      image: '/images/menu/hero-lunch.webp',
      alt: 'A plate of ugali, beef stew and greens beside a bowl of kachumbari',
      title: 'Lunch & dinner',
      blurb: 'Beef, goat, kienyeji chicken and fresh tilapia — priced plain, with a side, or with fries or pilau.',
    },
  },
  {
    key: 's',
    tab: 'Snacks',
    shortTab: 'Snacks',
    hero: {
      image: '/images/menu/hero-snacks.webp',
      alt: 'Golden samosas, masala fries and bhajia on a dark table',
      title: 'Snacks & sides',
      blurb: 'Mandazi warm from the fryer, samosas, bhajia, masala fries and nduma.',
    },
  },
  {
    key: 'd',
    tab: 'Drinks',
    shortTab: 'Drinks',
    hero: {
      image: '/images/menu/hero-drinks.webp',
      alt: 'Tall glasses of mango, passion fruit and pineapple mint juice',
      title: 'Drinks & dessert',
      blurb: 'Cold sodas, juice pressed to order, milkshakes and fruit.',
    },
  },
]

export const categoryByKey = Object.fromEntries(
  categories.map((category) => [category.key, category]),
) as Record<CategoryKey, Category>

const DEFAULT_SIDE = 'rice, chapati, ugali or mukimo'

export const sections: Section[] = [
  {
    id: 'hot-beverages',
    title: 'Hot beverages',
    category: 'b',
    image: {
      src: '/images/menu/hot-beverages.webp',
      alt: 'A steaming mug of milky spiced chai on a wooden table with honey, ginger, cardamom pods and mint',
    },
    dishes: [
      { name: 'African tea', price: '50' },
      { name: 'Black tea', price: '50' },
      { name: 'White tea', price: '80' },
      { name: 'Black chocolate', price: '80' },
      { name: 'White chocolate', price: '100' },
      { name: 'Ginger tea / Masala', price: '100', desc: 'Served with honey' },
      { name: 'Green mint tea', price: '100', desc: 'Served with honey' },
      { name: 'Lemon tea', price: '100', desc: 'Served with honey' },
    ],
  },
  {
    id: 'coffee-and-dairy',
    title: 'Coffee and dairy',
    category: 'b',
    image: {
      src: '/images/menu/coffee-and-dairy.webp',
      alt: 'A cappuccino with leaf latte art beside a tall glass of cold maziwa mala on slate',
    },
    dishes: [
      { name: 'Black coffee', price: '100' },
      { name: 'White coffee', price: '150 / 200' },
      { name: 'Cappuccino', price: '150 / 200' },
      { name: 'Cardamom tea', price: '150 / 200' },
      { name: 'Milo', price: '100' },
      { name: 'Dawa', price: '150' },
      { name: 'Milk', price: '100' },
      { name: 'Maziwa mala', price: '100' },
    ],
  },
  {
    id: 'breakfast-specials',
    title: 'Breakfast specials',
    category: 'b',
    image: {
      src: '/images/menu/breakfast-specials.webp',
      alt: 'A mug of thick uji power porridge drizzled with honey, with peanuts and arrowroot beside it',
    },
    dishes: [
      { name: 'Uji Power', price: '150', desc: 'Thick sweet porridge with cassava, arrowroots, peanuts and honey' },
      { name: 'Special Fries', price: '300', desc: 'Two sausages or samosa, with fries and coleslaw' },
      { name: 'Special Breakfast', price: '400', desc: 'Beans, sausage or bacon, and juice' },
      { name: 'Half Breakfast', price: '500', desc: 'Juice, bacon strips, sausage, samosa, mandazi and African tea' },
      { name: 'Half Breko', price: '400' },
    ],
  },
  {
    id: 'eggs',
    title: 'Eggs',
    category: 'b',
    image: {
      src: '/images/menu/eggs.webp',
      alt: 'A golden folded omelette with two sunny-side-up fried eggs, fries and kachumbari on a dark plate',
    },
    dishes: [
      { name: 'Boiled eggs', price: '100' },
      { name: 'Fried eggs', price: '100' },
      { name: 'Spanish omelet', price: '120' },
      { name: 'A Classic Spanish', price: '200', desc: 'Fluffy omelette with crispy fries' },
      { name: 'Scrambled eggs', price: '200', desc: 'Soft and creamy' },
    ],
  },
  {
    id: 'beef-goat-and-liver',
    title: 'Beef, goat and liver',
    category: 'm',
    image: {
      src: '/images/menu/beef-goat-liver.webp',
      alt: 'Fried beef cooked with onions and tomatoes on a white plate beside a folded chapati',
    },
    plates: [
      { name: 'Beef stew', plain: '350', withSide: '400', friesPilau: '450', side: DEFAULT_SIDE },
      { name: 'Fried beef', plain: '400', withSide: '450', friesPilau: '500', side: DEFAULT_SIDE },
      {
        name: 'Minced meat',
        plain: '400',
        withSide: '500',
        friesPilau: '550',
        side: 'spaghetti, rice, chapati, ugali or mukimo',
      },
      { name: 'Matumbo', plain: '300', withSide: '350', friesPilau: '400', side: DEFAULT_SIDE },
      { name: 'Fried liver', plain: '400', withSide: '450', friesPilau: '500', side: DEFAULT_SIDE },
      { name: 'Mbuzi (goat)', plain: '450', withSide: '500', friesPilau: '550', side: DEFAULT_SIDE },
    ],
  },
  {
    id: 'chicken-and-gizzard',
    title: 'Chicken and gizzard',
    category: 'm',
    image: {
      src: '/images/menu/chicken-and-gizzard.webp',
      alt: 'A bowl of kienyeji chicken stew beside a plate of ugali and greens on a wooden table',
    },
    plates: [
      { name: 'Chicken', plain: '350', withSide: '400', side: 'rice, chapati, ugali or fries' },
      { name: 'Pure Kienyeji chicken', plain: '450', withSide: '500', friesPilau: '550', side: DEFAULT_SIDE },
      { name: 'Gizzard', plain: '400', withSide: '450', friesPilau: '500', side: DEFAULT_SIDE },
    ],
  },
  {
    id: 'fish',
    title: 'Fish',
    category: 'm',
    image: {
      src: '/images/menu/fish.webp',
      alt: 'A whole fried tilapia on a white plate with ugali, greens and a lime wedge',
    },
    plates: [
      {
        name: 'Wet tilapia',
        plain: '600',
        withSide: '650',
        side: 'rice, chapati, ugali, fries or mukimo',
      },
    ],
  },
  {
    id: 'more-meat-and-fish',
    title: 'More meat and fish',
    category: 'm',
    image: {
      src: '/images/menu/more-meat-and-fish.webp',
      alt: 'A slate platter of fried chicken wings, fish fingers and fries with dipping sauces and lime',
    },
    dishes: [
      { name: 'Fried tilapia', price: '650', desc: 'With rice, chapati, ugali, fries or mukimo' },
      { name: 'Fish fillet', price: '550' },
      { name: 'Fish fingers', price: '550' },
      { name: 'Chicken wings', price: '400', desc: 'With rice, chapati, ugali, fries or mukimo' },
      { name: 'Oxtail', price: '150', desc: 'Slow-cooked in a rich broth' },
      { name: 'Chips nyama', price: '500' },
      { name: 'Full chicken', price: '1500' },
      { name: 'Full Kienyeji chicken', price: '2000' },
      { name: 'Spaghetti', price: '400' },
      { name: 'Stir fry', price: '300' },
      { name: 'Burger combo', price: '350' },
    ],
  },
  {
    id: 'vegetables-with',
    title: 'Vegetables with',
    category: 'm',
    image: {
      src: '/images/menu/vegetables-with.webp',
      alt: 'A bowl of sautéed vegetables with pilau rice and folded chapatis on a wooden table',
    },
    dishes: [
      { name: 'Rice', price: '250' },
      { name: 'Chapati', price: '200' },
      { name: 'Mukimo', price: '250' },
      { name: 'Pilau', price: '300' },
      { name: 'Stir fry', price: '200' },
      { name: 'Ugali', price: '200' },
    ],
  },
  {
    id: 'minji-with',
    title: 'Minji with',
    category: 'm',
    image: {
      src: '/images/menu/minji-with.webp',
      alt: 'A bowl of green peas curry beside soft chapatis and a bowl of rice',
    },
    dishes: [
      { name: 'Chapati or rice', price: '300' },
      { name: 'Pilau', price: '350' },
      { name: 'Mukimo', price: '300' },
      { name: 'Ugali', price: '250' },
    ],
  },
  {
    id: 'njahi-with',
    title: 'Njahi with',
    category: 'm',
    image: {
      src: '/images/menu/njahi-with.webp',
      alt: 'A bowl of black beans stew with a plate of rice and chapati',
    },
    dishes: [
      { name: 'Chapati or rice', price: '250' },
      { name: 'Pilau', price: '300' },
      { name: 'Mukimo', price: '300' },
      { name: 'Githeri', price: '250' },
    ],
  },
  {
    id: 'githeri-ugali-and-more',
    title: 'Githeri, ugali and more',
    category: 'm',
    image: {
      src: '/images/menu/githeri.webp',
      alt: 'A dark bowl of githeri topped with slices of avocado',
    },
    dishes: [
      { name: 'Githeri', price: '200' },
      { name: 'Spot On Githeri Special', price: '350' },
      { name: 'Matoke', price: '250' },
      { name: 'Ugali mala', price: '200' },
      { name: 'Ugali with scrambled eggs', price: '250' },
      { name: 'Rice with scrambled eggs', price: '300' },
    ],
  },
  {
    id: 'pastry-corner',
    title: 'Pastry corner',
    category: 's',
    image: {
      src: '/images/menu/pastry-corner.webp',
      alt: 'A stack of golden mandazi next to a glass mug of milky chai',
    },
    dishes: [
      { name: 'Mandazi', price: '40' },
      { name: 'Chapati', price: '50' },
      { name: 'Bread', price: '50' },
      { name: 'Toasted bread', price: '100' },
      { name: 'Pancake', price: '100' },
      { name: 'Whole meal pancake', price: '100' },
      { name: 'Naan bread', price: '120' },
      { name: 'Spring rolls', price: '100' },
    ],
  },
  {
    id: 'sides',
    title: 'Sides',
    category: 's',
    image: {
      src: '/images/menu/sides.webp',
      alt: 'A slate platter of samosas, spring rolls, kebab skewers, sausages and kachumbari with chili sauce',
    },
    dishes: [
      { name: 'Samosa', price: '50' },
      { name: 'Smokie', price: '60' },
      { name: 'Sausage', price: '80' },
      { name: 'Kebab', price: '100' },
      { name: 'Bacon', price: '200' },
      { name: 'Burger', price: '250' },
    ],
  },
  {
    id: 'fries-and-potatoes',
    title: 'Fries and potatoes',
    category: 's',
    image: {
      src: '/images/menu/fries-potatoes.webp',
      alt: 'Masala fries and crispy bhajia with dipping sauce and kachumbari',
    },
    dishes: [
      { name: 'Fries', price: '150' },
      { name: 'Masala fries', price: '200' },
      { name: 'Wedges', price: '200' },
      { name: 'Bhajia', price: '250' },
    ],
  },
  {
    id: 'nduma-cassava-and-plantain',
    title: 'Nduma, cassava and plantain',
    category: 's',
    image: {
      src: '/images/menu/nduma-cassava-and-plantain.webp',
      alt: 'A slate platter of fried nduma, cassava, sweet potato and plantain with red chili dip',
    },
    dishes: [
      { name: 'Plantain', price: '100' },
      { name: 'Boiled nduma', price: '150' },
      { name: 'Deep fried nduma', price: '150' },
      { name: 'Pan fried nduma with veggies', price: '200' },
      { name: 'Deep fried cassava', price: '150' },
      { name: 'Sweet potato', price: '100' },
      { name: 'Deep fried ngwaci', price: '100' },
    ],
  },
  {
    id: 'cold-drinks',
    title: 'Cold drinks',
    category: 'd',
    image: {
      src: '/images/menu/cold-drinks.webp',
      alt: 'Two cold soda bottles beside a tall glass of iced lemon water with lemon slices',
    },
    dishes: [
      { name: 'Coca-Cola', price: '100' },
      { name: 'Fanta Orange', price: '100' },
      { name: 'Fanta Passion', price: '100' },
      { name: 'Sprite', price: '100' },
      { name: 'Stoney Tangawizi', price: '100' },
      { name: 'Krest Bitter Lemon', price: '100' },
      { name: 'Water', price: '50' },
      { name: 'Lemon water', price: '50' },
    ],
  },
  {
    id: 'fresh-juice',
    title: 'Fresh juice',
    category: 'd',
    image: {
      src: '/images/menu/fresh-juice.webp',
      alt: 'Two tall glasses of fresh mango and passion fruit juice on a wooden table',
    },
    dishes: [
      { name: 'Passion juice', price: '200' },
      { name: 'Mango juice', price: '200' },
      { name: 'Hibiscus juice', price: '200' },
      { name: 'Pineapple mint juice', price: '200' },
      { name: 'Tropical cocktail', price: '200' },
      { name: 'Diet juice', price: '200', desc: 'Cucumber, apple, celery, avocado, mango' },
    ],
  },
  {
    id: 'dairy-and-dessert',
    title: 'Dairy and dessert',
    category: 'd',
    image: {
      src: '/images/menu/dairy-and-dessert.webp',
      alt: 'A strawberry milkshake topped with cream beside ice cream and a board of fresh fruit',
    },
    dishes: [
      { name: 'Yoghurt', price: '150', desc: 'Natural, strawberry or vanilla' },
      { name: 'Milkshake', price: '200' },
      { name: 'Ice cream', price: '150' },
      { name: 'Fruit platter', price: '200' },
    ],
  },
]

export type VisibleSection = {
  section: Section
  dishes: Dish[]
  plates: Plate[]
}

const dishText = (dish: Dish) => [dish.name, dish.price, dish.desc ?? ''].join(' ')
const plateText = (plate: Plate) =>
  [plate.name, plate.plain, plate.withSide, plate.friesPilau ?? '', plate.side].join(' ')

/**
 * Returns the sections to render. With a category and no query it returns that
 * category's menu; with a query it searches every category and keeps only the
 * matching items (or the whole section when its title matches).
 */
export function filterMenu(category: CategoryKey | null, query: string): VisibleSection[] {
  const term = query.trim().toLowerCase()
  const pool = category ? sections.filter((section) => section.category === category) : sections

  return pool.flatMap((section) => {
    const dishes = section.dishes ?? []
    const plates = section.plates ?? []

    if (!term) {
      return [{ section, dishes, plates }]
    }

    const titleMatched = section.title.toLowerCase().includes(term)
    const matchedDishes = titleMatched
      ? dishes
      : dishes.filter((dish) => dishText(dish).toLowerCase().includes(term))
    const matchedPlates = titleMatched
      ? plates
      : plates.filter((plate) => plateText(plate).toLowerCase().includes(term))

    if (!matchedDishes.length && !matchedPlates.length) return []

    return [{ section, dishes: matchedDishes, plates: matchedPlates }]
  })
}

export function countItems(visible: VisibleSection[]): number {
  return visible.reduce((total, entry) => total + entry.dishes.length + entry.plates.length, 0)
}
