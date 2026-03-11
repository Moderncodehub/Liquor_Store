import { Product } from "./cart-context"

export const products: Product[] = [
  // Whiskey
  {
    id: "whiskey-1",
    name: "Jack Daniel's Tennessee Whiskey",
    price: 29.99,
    category: "Whiskey",
    image: "/products/whiskey-1.jpg",
    description: "Classic Tennessee whiskey with smooth vanilla and caramel notes."
  },
  {
    id: "whiskey-2",
    name: "Maker's Mark Bourbon",
    price: 34.99,
    category: "Whiskey",
    image: "/products/whiskey-2.jpg",
    description: "Premium Kentucky bourbon with rich, full flavor."
  },
  {
    id: "whiskey-3",
    name: "Crown Royal Canadian Whisky",
    price: 31.99,
    category: "Whiskey",
    image: "/products/whiskey-3.jpg",
    description: "Smooth Canadian whisky with delicate vanilla flavor."
  },
  // Vodka
  {
    id: "vodka-1",
    name: "Grey Goose Vodka",
    price: 39.99,
    category: "Vodka",
    image: "/products/vodka-1.jpg",
    description: "Premium French vodka with exceptional smoothness."
  },
  {
    id: "vodka-2",
    name: "Tito's Handmade Vodka",
    price: 24.99,
    category: "Vodka",
    image: "/products/vodka-2.jpg",
    description: "Craft American vodka made in small batches."
  },
  {
    id: "vodka-3",
    name: "Absolut Vodka",
    price: 22.99,
    category: "Vodka",
    image: "/products/vodka-3.jpg",
    description: "Swedish vodka with pure and natural taste."
  },
  // Wine
  {
    id: "wine-1",
    name: "Caymus Cabernet Sauvignon",
    price: 89.99,
    category: "Wine",
    image: "/products/wine-1.jpg",
    description: "Rich Napa Valley red with dark fruit and oak."
  },
  {
    id: "wine-2",
    name: "Kim Crawford Sauvignon Blanc",
    price: 15.99,
    category: "Wine",
    image: "/products/wine-2.jpg",
    description: "Crisp New Zealand white with citrus notes."
  },
  {
    id: "wine-3",
    name: "Meiomi Pinot Noir",
    price: 21.99,
    category: "Wine",
    image: "/products/wine-3.jpg",
    description: "California red with bright cherry and earthy tones."
  },
  // Beer
  {
    id: "beer-1",
    name: "Budweiser 24-Pack",
    price: 24.99,
    category: "Beer",
    image: "/products/beer-1.jpg",
    description: "Classic American lager, cold and refreshing."
  },
  {
    id: "beer-2",
    name: "Modelo Especial 12-Pack",
    price: 18.99,
    category: "Beer",
    image: "/products/beer-2.jpg",
    description: "Premium Mexican lager with rich flavor."
  },
  {
    id: "beer-3",
    name: "Blue Moon Belgian White 6-Pack",
    price: 12.99,
    category: "Beer",
    image: "/products/beer-3.jpg",
    description: "Belgian-style wheat ale with orange peel."
  },
  // Tequila
  {
    id: "tequila-1",
    name: "Patron Silver Tequila",
    price: 49.99,
    category: "Tequila",
    image: "/products/tequila-1.jpg",
    description: "Ultra-premium silver tequila, smooth and versatile."
  },
  {
    id: "tequila-2",
    name: "Don Julio Reposado",
    price: 54.99,
    category: "Tequila",
    image: "/products/tequila-2.jpg",
    description: "Aged 8 months with notes of agave and vanilla."
  },
  // Rum
  {
    id: "rum-1",
    name: "Captain Morgan Spiced Rum",
    price: 19.99,
    category: "Rum",
    image: "/products/rum-1.jpg",
    description: "Caribbean rum with secret spices."
  },
  {
    id: "rum-2",
    name: "Bacardi Superior White Rum",
    price: 16.99,
    category: "Rum",
    image: "/products/rum-2.jpg",
    description: "Light, mixable white rum for cocktails."
  },
  // Convenience Items
  {
    id: "snack-1",
    name: "Doritos Nacho Cheese",
    price: 4.99,
    category: "Snacks",
    image: "/products/snack-1.jpg",
    description: "Bold tortilla chips with classic nacho cheese."
  },
  {
    id: "snack-2",
    name: "Lay's Classic Potato Chips",
    price: 4.49,
    category: "Snacks",
    image: "/products/snack-2.jpg",
    description: "Crispy, salty potato chip perfection."
  },
  {
    id: "drink-1",
    name: "Red Bull Energy 4-Pack",
    price: 9.99,
    category: "Beverages",
    image: "/products/drink-1.jpg",
    description: "Energy drink to keep you going."
  },
  {
    id: "drink-2",
    name: "Coca-Cola Classic 6-Pack",
    price: 6.99,
    category: "Beverages",
    image: "/products/drink-2.jpg",
    description: "The original taste of Coca-Cola."
  },
  {
    id: "mixer-1",
    name: "Schweppes Tonic Water 6-Pack",
    price: 5.99,
    category: "Mixers",
    image: "/products/mixer-1.jpg",
    description: "Premium tonic for your favorite cocktails."
  },
  {
    id: "mixer-2",
    name: "Fever-Tree Ginger Beer 4-Pack",
    price: 7.99,
    category: "Mixers",
    image: "/products/mixer-2.jpg",
    description: "Spicy ginger beer for Moscow Mules."
  },
  {
    id: "ice-1",
    name: "Party Ice 10lb Bag",
    price: 3.99,
    category: "Ice & Essentials",
    image: "/products/ice-1.jpg",
    description: "Crystal clear ice for any occasion."
  },
  {
    id: "tobacco-1",
    name: "Marlboro Red Box",
    price: 14.99,
    category: "Tobacco",
    image: "/products/tobacco-1.jpg",
    description: "Classic full-flavor cigarettes."
  },
]

export const categories = [
  { name: "Whiskey", icon: "🥃" },
  { name: "Vodka", icon: "🍸" },
  { name: "Wine", icon: "🍷" },
  { name: "Beer", icon: "🍺" },
  { name: "Tequila", icon: "🌵" },
  { name: "Rum", icon: "🏝️" },
  { name: "Snacks", icon: "🍿" },
  { name: "Beverages", icon: "🥤" },
  { name: "Mixers", icon: "🧊" },
  { name: "Ice & Essentials", icon: "❄️" },
  { name: "Tobacco", icon: "🚬" },
]

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category)
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.slice(0, 8)
}
