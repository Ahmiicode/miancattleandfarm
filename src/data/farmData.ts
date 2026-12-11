import milkCategoryImg from '@/src/assets/images/product_cat_milk_1794651550470.jpg';
import cheeseCategoryImg from '@/src/assets/images/product_cat_cheese_1794651549183.jpg';
import butterCategoryImg from '@/src/assets/images/product_cat_butter_1794651550352.jpg';
import creamCategoryImg from '@/src/assets/images/product_cat_cream_1794651550259.jpg';
import featuredRecipeBgImg from '@/src/assets/images/featured_recipe_bg_1794651550822.jpg';
import featuredRecipeIceCreamImg from '@/src/assets/images/featured_recipe_icecream_1794651550900.jpg';
import pecorinoImg from '@/src/assets/images/shop_pecorino_romano_1794651550177.jpg';
import evaporatedMilkImg from '@/src/assets/images/shop_evaporated_milk_1794651550909.jpg';
import sourCreamImg from '@/src/assets/images/shop_farm_sour_cream_1794651552648.jpg';
import ricottaSalataImg from '@/src/assets/images/shop_ricotta_salata_1794651551176.jpg';
import teamSectionBgImg from '@/src/assets/images/team_section_bg_1794651552191.jpg';
import teamBobbyImg from '@/src/assets/images/team_bobby_young_1794651552956.jpeg';
import teamJoseImg from '@/src/assets/images/team_jose_morrison_1794651553959.jpeg';
import teamLauraImg from '@/src/assets/images/team_laura_smith_1794651554447.jpeg';
import teamTylerImg from '@/src/assets/images/team_tyler_holland_1794651553889.jpeg';
import teamTylerrImg from '@/src/assets/images/team_tyler_holland_179465155388.jpeg';
import teamTylerrrImg from '@/src/assets/images/team_tyler_holland_17946515538.jpeg';
import blogDeliciousImg from '@/src/assets/images/blog_it_was_delicious_1794651554900.jpg';
import blogButterImg from '@/src/assets/images/blog_butter_of_a_dream_1794651556574.jpg';

export const FARM_ADDRESS = 'CHAK NO 140 GB GOJRA ROAD NEW SAMUNDRI';

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
  targetSection: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    title: 'Milk and More!',
    subtitle: 'Fresh. Local. Delivered',
    ctaLabel: 'View our products',
    image: '/images/home-1-slide-1.jpg',
    targetSection: '#products',
  },
  {
    id: 'slide-2',
    title: 'Creamy Cheese',
    subtitle: 'Fresh. Local. Delivered',
    ctaLabel: 'View our products',
    image: '/images/home-1-slide-2.jpg',
    targetSection: '#shop',
  },
  {
    id: 'slide-3',
    title: 'Sweet Ice Cream',
    subtitle: 'Fresh. Local. Delivered',
    ctaLabel: 'View our products',
    image: '/images/home-1-slide-3.jpg',
    targetSection: '#recipe',
  },
];

export interface WelcomeFeature {
  id: string;
  title: string;
  description: string;
  image: string;
  buttonLabel: string;
  targetSection: string;
}

export const WELCOME_FEATURES: WelcomeFeature[] = [
  {
    id: 'our-dairy-farm',
    title: 'Our Dairy Farm',
    description:
      'Spanning lush green pastures tended for generations, our family dairy combines time-honored stewardship with gentle morning milking.',
    image: '/images/service3-370x300.mp4',
    buttonLabel: 'discover history',
    targetSection: '#about',
  },
  {
    id: 'meet-our-cows',
    title: 'Meet Our Cows',
    description:
      'Our pasture-raised dairy herd grazes freely on clover and meadow grasses, producing naturally rich, wholesome cream and fresh milk.',
    image: '/images/service2-370x300.jpeg',
    buttonLabel: 'view cows',
    targetSection: '#fresh',
  },
  {
    id: 'our-organic-food',
    title: 'Our Organic Food',
    description:
      'From aged farmhouse cheeses to cultured butter and velvety sour cream, every batch is crafted pure without artificial additives.',
    image: '/images/service1-370x300.jpg',
    buttonLabel: 'shop now',
    targetSection: '#products',
  },
];

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  fullStory: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    year: '1974',
    title: 'Our Story',
    description:
      'Founded as a modest family homestead with twelve grazing cows and a stone creamery barn, our farm began bottling whole unhomogenized milk at dawn for neighboring families.',
    fullStory:
      'In the spring of 1974, the family cleared forty acres of meadowland and built the original timber milking parlor. Neighbors walked down the lane every morning with glass pitchers to collect warm, rich milk straight from the cooling vat.',
  },
  {
    year: '1980',
    title: 'Starting a Farm',
    description:
      'With growing local demand for natural dairy, we expanded our pastures, planted nutrient-dense alfalfa and clover fields, and introduced traditional small-batch butter churning.',
    fullStory:
      'By 1980, the herd had grown to sixty healthy cows. Installing a wooden barrel churn and stone curing cellar allowed the creamery to craft golden salted butter and fresh farmer’s cheese year-round.',
  },
  {
    year: '1992',
    title: 'The Best Milk in the State',
    description:
      'Our commitment to grass-fed nutrition and gentle low-temperature pasteurization earned regional gold ribbons for milk purity, creamline thickness, and farmstead cheddar.',
    fullStory:
      'In 1992, state agricultural judges awarded our creamery top honors for butterfat balance and clean pasture flavor, cementing our reputation among local bakers, cheesemakers, and households.',
  },
  {
    year: '2004',
    title: 'Store Opening',
    description:
      'We opened the doors to our welcoming country farmstead market, inviting families to sample aged Pecorino, hand-ladled ricotta, and fresh-churned ice cream straight from the source.',
    fullStory:
      'The 2004 farm store brought the creamery and community together under one timber roof, complete with viewing windows into the cheese aging room and an ice cream counter.',
  },
  {
    year: '2012',
    title: 'Online Shop and Shipment',
    description:
      'Launching insulated cold-chain delivery brought our glass-bottled milk, farm sour cream, and artisan cheeses directly from our pastures to kitchen tables across the region.',
    fullStory:
      'Since 2012, chilled dawn dispatches ensure every bottle of milk and wedge of cheese arrives at peak freshness while preserving the farmstead traditions established nearly five decades ago.',
  },
];

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'milk',
    name: 'Milk',
    description: "Dairy farming's been part of agriculture for thousands of years.",
    image: milkCategoryImg,
  },
  {
    id: 'cheese',
    name: 'Cheese',
    description: "Dairy farming's been part of agriculture for thousands of years.",
    image: cheeseCategoryImg,
  },
  {
    id: 'butter',
    name: 'Butter',
    description: "Dairy farming's been part of agriculture for thousands of years.",
    image: butterCategoryImg,
  },
  {
    id: 'cream',
    name: 'Cream',
    description: "Dairy farming's been part of agriculture for thousands of years.",
    image: creamCategoryImg,
  },
];

export interface ShopProductOption {
  label: string;
  price: number;
}

export interface ShopProduct {
  id: number;
  name: string;
  priceMin: number;
  priceMax: number;
  image: string;
  category: string;
  description: string;
  options: ShopProductOption[];
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 471,
    name: 'Pecorino Romano',
    priceMin: 18.9,
    priceMax: 38.0,
    image: pecorinoImg,
    category: 'Aged Cheese',
    description:
      'Hard, savory, cave-aged wheel cheese with a crystalline texture and sharp nutty finish. Ideal for grating over pasta or slicing alongside figs.',
    options: [
      { label: '250g Wedge', price: 18.9 },
      { label: '500g Block', price: 28.5 },
      { label: '1kg Half Wheel', price: 38.0 },
    ],
  },
  {
    id: 458,
    name: 'Evaporated Milk',
    priceMin: 4.9,
    priceMax: 8.99,
    image: evaporatedMilkImg,
    category: 'Fresh Milk',
    description:
      'Slow-simmered farm milk bottled in reusable glass for velvety sauces, custard pies, and rich morning coffee.',
    options: [
      { label: '350ml Glass Bottle', price: 4.9 },
      { label: '750ml Family Bottle', price: 8.99 },
    ],
  },
  {
    id: 448,
    name: 'Farm Sour Cream',
    priceMin: 12.5,
    priceMax: 29.0,
    image: sourCreamImg,
    category: 'Cultured Cream',
    description:
      'Thick, spoonable sweet farm cream cultured overnight for a clean tang and luxurious silkiness in baking and savory toppings.',
    options: [
      { label: '400g Ceramic Crock', price: 12.5 },
      { label: '1kg Baker Tub', price: 29.0 },
    ],
  },
  {
    id: 438,
    name: 'Ricotta Salata',
    priceMin: 15.99,
    priceMax: 68.99,
    image: ricottaSalataImg,
    category: 'Pressed Cheese',
    description:
      'Snow-white whey cheese pressed in woven baskets, lightly salted, and aged until firm and crumbly with a bright, clean milky flavor.',
    options: [
      { label: '300g Wedge', price: 15.99 },
      { label: '750g Loaf', price: 36.5 },
      { label: '1.5kg Full Wheel', price: 68.99 },
    ],
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  socials: ('twitter' | 'facebook' | 'linkedin' | 'gplus')[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '',
    name: 'Business Owner',
    role: '',
    image: teamBobbyImg,
    socials: ['twitter', 'facebook', 'linkedin'],
  },
  {
    id: '',
    name: 'Doctor',
    role: '',
    image: teamJoseImg,
    socials: ['twitter', 'facebook', 'gplus'],
  },
  {
    id: '',
    name: 'Accountant',
    role: '',
    image: teamLauraImg,
    socials: ['twitter', 'facebook', 'gplus'],
  },
  {
    id: '',
    name: 'Nutritionist',
    role: '',
    image: teamTylerImg,
    socials: ['twitter', 'facebook', 'linkedin'],
  },
   {
    id: '',
    name: 'Nutritionist',
    role: '',
    image: teamTylerrrImg,
    socials: ['twitter', 'facebook', 'linkedin'],
  },
   {
    id: '',
    name: 'Nutritionist',
    role: '',
    image: teamTylerrImg,
    socials: ['twitter', 'facebook', 'linkedin'],
  },
];

export interface BlogPost {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  fullText: string[];
  author: string;
  views: number;
  comments: number;
  image: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'it-was-delicious',
    date: 'August 23, 2016',
    title: 'It Was Delicious',
    excerpt:
      'Warm morning milk and fresh seasonal berries come together in simple farmstead puddings that capture late-summer pasture sweetness.',
    fullText: [
      'Nothing compares to cold glass-bottled whole milk poured beside freshly picked strawberries and softly whipped farm cream. When pasture grasses are lush, the natural beta-carotene and rich creamline transform even the simplest pantry dessert.',
      'In our farm kitchen, we gently warm milk with a split vanilla bean before folding it into whipped cream and layering ripe orchard fruit inside chilled glass jars.',
    ],
    author: 'Philip James',
    views: 272,
    comments: 0,
    image: blogDeliciousImg,
  },
  {
    id: 'a-better-cream-life',
    date: 'August 14, 2016',
    title: 'A Better Cream Life',
    excerpt:
      'Discover how slow separation and gentle chilling preserve the natural sweet aroma and whipping stability of pure pasture cream.',
    fullText: [
      'True heavy cream needs neither stabilizers nor gums when it comes straight from healthy, relaxed cows grazing fresh meadow clover. Slow cooling allows fat globules to rise intact.',
      'Whether poured over warm berry cobblers or whipped into soft peaks for Sunday breakfast waffles, fresh farm cream holds a clean, lingering finish.',
    ],
    author: 'Philip James',
    views: 263,
    comments: 0,
    image: '/images/post-5-370x300.jpg',
  },
  {
    id: 'butter-of-a-dream',
    date: 'August 5, 2016',
    title: 'Butter of a Dream',
    excerpt:
      'Cultured overnight and hand-paddled in small wooden batches, golden farm butter brings deep hazelnut richness to crusty sourdough.',
    fullText: [
      'Before churning, we rest fresh sweet cream with heritage dairy cultures for twenty-four hours so subtle nutty aromatics develop naturally.',
      'Once washed in cold spring water and folded with flaky sea salt, each golden block is wrapped in unbleached parchment ready for warm toast or flaky pastry.',
    ],
    author: 'Philip James',
    views: 265,
    comments: 0,
    image: blogButterImg,
  },
];

export const FEATURED_RECIPE = {
  eyebrow: 'Featured Recipe',
  title: "The Only Ice Cream Recipe You'll Ever Need",
  description:
    'Although any mammal can produce milk, commercial dairy farms are typically one-species enterprises. In developed countries, dairy farms typically consist of high producing dairy cows. Other species used in commercial dairy farming include goats, sheep, and camels. Donkeys in Italy.',
  bgImage: featuredRecipeBgImg,
  dishImage: featuredRecipeIceCreamImg,
  ingredients: [
    '2 cups heavy farm cream',
    '1 cup fresh whole pasture milk',
    '2/3 cup pure cane sugar',
    '1/8 tsp fine sea salt',
    '6 large farm egg yolks',
    '1 whole vanilla bean, split & scraped',
  ],
  steps: [
    'Simmer milk, cream, sugar, salt, and scraped vanilla bean gently in a heavy saucepan until steaming.',
    'Whisk egg yolks in a bowl, slowly temper with warm cream mixture, and return to low heat until thick enough to coat a wooden spoon.',
    'Strain through a fine sieve into a chilled bowl, rest overnight in the refrigerator, then churn until softly frozen and velvety.',
  ],
};

export const SECTION_ASSETS = {
  teamBg: teamSectionBgImg,
  logo: '/images/logo.png',
  footerLogo: '/images/logo.png',
  yellowBg: '/images/yellow_bg.jpg',
  bigCow: '/images/logo.png',
  freshBg: '/images/bg_fresh.jpg',
  girl: '/images/girl.jpeg',
  cowLittle: '/images/cow_little.jpg',
  intro1: '/images/intro1.jpg',
  intro2: '/images/intro2.jpg',
};
