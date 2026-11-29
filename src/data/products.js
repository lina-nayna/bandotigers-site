export const STORE = 'https://shop.bandotigerss.com'

export const products = [
  // ── HOODIES ──
  {
    id: '2',
    img: '/hoodie-zwart.png',
    productImg: '/hoodie-zwart.png',
    name: 'Victory Hoodie',
    sub: 'Obsidian Black',
    price: '€ 85.00',
    tag: 'Bestseller',
    handle: 'victory-hoodie-black',
    category: 'hoodie',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    variantIds: {
      XS:  '53935889121621',
      S:   '53936410788181',
      M:   '53936410820949',
      L:   '53936410853717',
      XL:  '53936410886485',
      XXL: '53936410919253',
    },
    description: 'The signature Victory Hoodie in pitch black. Heavyweight 450gsm fleece. Oversized fit. Embroidered tiger detail. Two forces. One identity.',
    details: ['450gsm heavyweight fleece','Oversized fit — size up not required','Embroidered tiger graphic','Kangaroo pocket','100% cotton'],
  },
  {
    id: '1',
    img: '/hoodie-wit.png',
    productImg: '/hoodie-wit.png',
    name: 'Victory Hoodie',
    sub: 'Off-White',
    price: '€ 85.00',
    tag: 'Bestseller',
    handle: 'victory-hoodie-white',
    category: 'hoodie',
    sizes: ['XS', 'S', 'M', 'L'],
    variantIds: {
      XS: '53935889056085',
      S:  '53936411509077',
      M:  '53936411541845',
      L:  '53936411574613',
    },
    description: 'The signature Victory Hoodie in off-white. Heavyweight 450gsm fleece. Oversized fit. Embroidered tiger detail.',
    details: ['450gsm heavyweight fleece','Oversized fit — size up not required','Embroidered tiger graphic','Kangaroo pocket','100% cotton'],
  },
  {
    id: '4',
    img: '/hoodie-navy.png',
    productImg: '/hoodie-navy.png',
    name: 'Victory Hoodie',
    sub: 'Navy Blue',
    price: '€ 85.00',
    tag: 'Limited',
    handle: 'victory-hoodie-navy-blue',
    category: 'hoodie',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    variantIds: {
      XS: '53936409248085',
      S:  '53936321134933',
      M:  '53936321167701',
      L:  '53936321200469',
      XL: '53936321233237',
    },
    description: 'The Victory Hoodie in deep navy blue. Heavyweight 450gsm fleece. Oversized fit. Embroidered tiger detail.',
    details: ['450gsm heavyweight fleece','Oversized fit — size up not required','Embroidered tiger graphic','Kangaroo pocket','100% cotton'],
  },

  // ── T-SHIRTS ──
  {
    id: '5',
    img: '/shirt-wit.png',
    productImg: '/shirt-wit.png',
    name: 'BT Tee',
    sub: 'White',
    price: '€ 39.99',
    tag: 'Essential',
    handle: 'bt-tee-white',
    category: 'shirt',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    variantIds: {
      XS: '53936408985941',
      S:  '53936359702869',
      M:  '53936359735637',
      L:  '53936359768405',
      XL: '53936359801173',
    },
    description: 'The essential BT Tee in clean white. Premium 240gsm jersey. Slightly oversized. Minimal tiger logo at the chest.',
    details: ['240gsm premium jersey','Slightly oversized fit','Tiger logo at chest','100% cotton'],
  },
  {
    id: '6',
    img: '/shirt-zwart.png',
    productImg: '/shirt-zwart.png',
    name: 'Amsterdam Edition Tee',
    sub: 'Black',
    price: '€ 39.99',
    tag: 'Limited edition',
    handle: 'amsterdam-edition-t-shirt-black',
    category: 'shirt',
    sizes: ['S', 'M', 'L', 'XL'],
    variantIds: {
      S:  '53936323723605',
      M:  '53936323756373',
      L:  '53936323789141',
      XL: '53936323821909',
    },
    description: 'Limited Amsterdam Edition in black. Premium 240gsm jersey. Slightly oversized. Tiger graphic with Amsterdam signature detail.',
    details: ['240gsm premium jersey','Slightly oversized fit','Amsterdam tiger graphic','Limited run','100% cotton'],
  },
  {
    id: '8',
    img: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/green_tee_achter.png?v=1781801730',
    productImg: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/green_tee_achter.png?v=1781801730',
    name: 'Amsterdam Edition Tee',
    sub: 'Green',
    price: '€ 39.99',
    tag: 'Limited edition',
    handle: 'amsterdam-edition-t-shirt-green',
    category: 'shirt',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    variantIds: {
      XS:  '53936409182549',
      S:   '53936322904405',
      M:   '53936322937173',
      L:   '53936322969941',
      XL:  '53936323002709',
      XXL: '53936409215317',
    },
    description: 'Limited Amsterdam Edition in army green. Premium 240gsm jersey. Slightly oversized. Amsterdam tiger graphic.',
    details: ['240gsm premium jersey','Slightly oversized fit','Amsterdam tiger graphic','Limited run','100% cotton'],
  },
  {
    id: '11',
    img: '/shirt-bandotigers-wit-v2.png',
    productImg: '/shirt-bandotigers-wit-v2.png',
    name: 'Bando tigers Tee',
    sub: 'White',
    price: '€ 34.99',
    tag: 'low in stock',
    handle: 'bt-tee-stone-white',
    category: 'shirt',
    sizes: ['XS', 'S'],
    variantIds: {
      XS: '53936453517653',
      S:  '53936453550421',
    },
    description: 'Bold Bando Tigers gothic lettering across the back, in black on off-white. Premium 240gsm jersey. Slightly oversized.',
    details: ['240gsm premium jersey','Slightly oversized fit','Bando Tigers print on back','100% cotton'],
  },
  {
    id: '7',
    img: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/oranje_tee_achter.png?v=1781783694',
    productImg: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/oranje_tee_achter.png?v=1781783694',
    name: 'Bando tigers Tee',
    sub: 'Orange',
    price: '€ 34.99',
    tag: 'low in stock',
    handle: 'tiger-tee-orange',
    category: 'shirt',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    variantIds: {
      XS:  '53936409084245',
      S:   '53936324477269',
      M:   '53936324510037',
      L:   '53936324542805',
      XL:  '53936324575573',
      XXL: '53936409117013',
    },
    description: 'The boldest piece in the collection. Premium 240gsm jersey. Slightly oversized. Tiger logo in tonal orange. Stand out without saying a word.',
    details: ['240gsm premium jersey','Slightly oversized fit','Tiger logo at chest','100% cotton'],
  },
  {
    id: '9',
    img: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/bt-swim-short-black-front.jpg?v=1781920434',
    productImg: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/bt-swim-short-black-front.jpg?v=1781920434',
    name: 'BT Swim Short',
    sub: 'Black',
    price: '€ 24.99',
    tag: 'Summer',
    handle: 'tiger-shorts-black',
    category: 'short',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    variantIds: {
      XS: '53936409706837',
      S:  '53936321823061',
      M:  '53936321855829',
      L:  '53936321888597',
      XL: '53936321921365',
    },
    description: 'Premium swim shorts in pitch black. Quick-dry fabric. Minimal tiger logo at the hip. From pool to street — no change needed.',
    details: ['Quick-dry fabric','Elastic waistband with drawstring','Side pockets','Minimal tiger logo at hip','Liner included'],
  },
  {
    id: '10',
    img: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/shorts-navy-front-v3.jpg?v=1781925921',
    productImg: 'https://cdn.shopify.com/s/files/1/1047/2036/7957/files/shorts-navy-front-v3.jpg?v=1781925921',
    name: 'BT Swim Short',
    sub: 'Navy Blue',
    price: '€ 24.99',
    tag: 'Summer',
    handle: 'tiger-shorts-navy-blue',
    category: 'short',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    variantIds: {
      XS: '53936410067285',
      S:  '53936322445653',
      M:  '53936322478421',
      L:  '53936322511189',
      XL: '53936322543957',
    },
    description: 'Premium swim shorts in deep navy blue. Quick-dry fabric. Minimal tiger logo at the hip. Designed for the water. Built for the streets.',
    details: ['Quick-dry fabric','Elastic waistband with drawstring','Side pockets','Minimal tiger logo at hip','Liner included'],
  },
]

/* ── SALE ──
   Zet active op false om de sale te stoppen. Het percentage moet gelijk
   zijn aan de korting in Shopify, anders klopt de prijs op de site niet
   met de prijs bij het afrekenen. */
export const SALE = {
  active: true,
  percent: 60,
  label: 'Black Friday',
}

export function basePrice(product) {
  return parseFloat(product.price.replace('€', '').replace(',', '.').trim())
}

export function currentPrice(product) {
  const base = basePrice(product)
  if (!SALE.active) return base
  return Math.round(base * (1 - SALE.percent / 100) * 100) / 100
}

export function formatPrice(n) {
  return '€ ' + n.toFixed(2)
}
