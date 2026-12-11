content = r'''// Chilli King - complete menu transcribed from the four menu pages uploaded on 11 Dec 2026.
// Prices are in INR. Combo offers are listed at the advertised combo price.
export const MENU = [
  {
    category: 'Soups',
    items: [
      { id: 'soup-manchow-veg', name: 'Manchow Soup - Veg', price: 100, veg: true },
      { id: 'soup-manchow-chicken', name: 'Manchow Soup - Chicken', price: 130, veg: false },
      { id: 'soup-hot-sour-veg', name: 'Hot & Sour Soup - Veg', price: 130, veg: true },
      { id: 'soup-hot-sour-chicken', name: 'Hot & Sour Soup - Chicken', price: 150, veg: false },
      { id: 'soup-sweet-corn-veg', name: 'Sweet Corn Soup - Veg', price: 130, veg: true },
      { id: 'soup-sweet-corn-chicken', name: 'Sweet Corn Soup - Chicken', price: 150, veg: false }
    ]
  },
  {
    category: 'Veg Starters',
    items: [
      { id: 'veg-gobi-manchurian', name: 'Gobi Manchurian (Cauliflower)', price: 170, veg: true },
      { id: 'veg-gobi-chilli-dry', name: 'Gobi Chilli Dry (Cauliflower)', price: 180, veg: true },
      { id: 'veg-manchurian-dry', name: 'Veg Manchurian Dry', price: 180, veg: true },
      { id: 'veg-chilli-dry', name: 'Veg Chilli Dry', price: 200, veg: true },
      { id: 'veg-schezwan-dry', name: 'Veg Schezwan Dry', price: 200, veg: true },
      { id: 'paneer-manchurian-dry', name: 'Paneer Manchurian Dry', price: 220, veg: true },
      { id: 'paneer-schezwan-dry', name: 'Paneer Schezwan Dry', price: 230, veg: true },
      { id: 'paneer-chilli-dry', name: 'Paneer Chilli Dry', price: 240, veg: true },
      { id: 'paneer-double-crispy', name: 'Paneer Double Crispy', price: 250, veg: true },
      { id: 'paneer-spicy-dragon', name: 'Paneer Spicy Dragon', price: 250, veg: true },
      { id: 'crispy-chilli-potato', name: 'Crispy Chilli Potato', price: 250, veg: true },
      { id: 'honey-chilli-potato', name: 'Honey Chilli Potato', price: 250, veg: true },
      { id: 'paneer-butter-pepper-garlic', name: 'Paneer Butter Pepper Garlic', price: 280, veg: true }
    ]
  },
  {
    category: 'Chicken Starters',
    items: [
      { id: 'chicken-lollipop-dry-4', name: 'Chicken Lollipop Dry (4 pcs)', price: 160, veg: false },
      { id: 'chicken-lollipop-dry-8', name: 'Chicken Lollipop Dry (8 pcs)', price: 270, veg: false },
      { id: 'chicken-lollipop-masala-4', name: 'Chicken Lollipop Masala (4 pcs)', price: 190, veg: false },
      { id: 'chicken-lollipop-masala-8', name: 'Chicken Lollipop Masala (8 pcs)', price: 320, veg: false },
      { id: 'chicken-manchurian-dry', name: 'Chicken Manchurian Dry', price: 200, veg: false },
      { id: 'chicken-schezwan-dry', name: 'Chicken Schezwan Dry', price: 200, veg: false },
      { id: 'chicken-chilli-dry', name: 'Chicken Chilli Dry', price: 210, veg: false },
      { id: 'chicken-double-crispy', name: 'Chicken Double Crispy', price: 250, veg: false },
      { id: 'chicken-spicy-dragon', name: 'Chicken Spicy Dragon', price: 250, veg: false },
      { id: 'chicken-butter-pepper-garlic', name: 'Chicken Butter Pepper Garlic', price: 280, veg: false },
      { id: 'chicken-oyster-sauce', name: 'Chicken Oyster Sauce', price: 280, veg: false }
    ]
  },
  {
    category: 'Momos',
    items: [
      { id: 'momo-veg-steam', name: 'Veg Steam Momos (6 pcs)', price: 120, veg: true },
      { id: 'momo-veg-fried', name: 'Veg Fried Momos (6 pcs)', price: 140, veg: true },
      { id: 'momo-veg-peri-peri', name: 'Veg Peri Peri Momos (6 pcs)', price: 150, veg: true },
      { id: 'momo-cheese-corn', name: 'Cheese Corn Momos (6 pcs)', price: 160, veg: true },
      { id: 'momo-chicken-steam', name: 'Chicken Steam Momos (6 pcs)', price: 140, veg: false },
      { id: 'momo-chicken-fried', name: 'Chicken Fried Momos (6 pcs)', price: 160, veg: false },
      { id: 'momo-chicken-peri-peri', name: 'Chicken Peri Peri Momos (6 pcs)', price: 170, veg: false },
      { id: 'momo-veg-manchurian', name: 'Veg Momo Manchurian', price: 220, veg: true },
      { id: 'momo-veg-chilli', name: 'Veg Momo Chilli', price: 230, veg: true },
      { id: 'momo-chicken-manchurian', name: 'Chicken Momo Manchurian', price: 240, veg: false },
      { id: 'momo-chicken-chilli', name: 'Chicken Momo Chilli', price: 250, veg: false }
    ]
  },
  {
    category: 'Chopsuey',
    items: [
      { id: 'chopsuey-veg', name: 'Veg Chinese Bhel', price: 180, veg: true },
      { id: 'chopsuey-chicken', name: 'Chicken Chinese Bhel', price: 210, veg: false }
    ]
  },
  {
    category: 'Noodles',
    items: [
      { id: 'noodles-hakka-veg', name: 'Hakka Noodles - Veg', price: 140, veg: true },
      { id: 'noodles-hakka-egg', name: 'Hakka Noodles - Egg', price: 160, veg: false },
      { id: 'noodles-hakka-chicken', name: 'Hakka Noodles - Chicken', price: 190, veg: false },
      { id: 'noodles-chowmein-veg', name: 'Chowmin - Veg', price: 150, veg: true },
      { id: 'noodles-chowmein-egg', name: 'Chowmin - Egg', price: 170, veg: false },
      { id: 'noodles-chowmein-chicken', name: 'Chowmin - Chicken', price: 200, veg: false },
      { id: 'noodles-schezwan-veg', name: 'Schezwan Noodles - Veg', price: 150, veg: true },
      { id: 'noodles-schezwan-egg', name: 'Schezwan Noodles - Egg', price: 170, veg: false },
      { id: 'noodles-schezwan-chicken', name: 'Schezwan Noodles - Chicken', price: 200, veg: false },
      { id: 'noodles-peri-peri-veg', name: 'Peri Peri Noodles - Veg', price: 160, veg: true },
      { id: 'noodles-peri-peri-egg', name: 'Peri Peri Noodles - Egg', price: 180, veg: false },
      { id: 'noodles-peri-peri-chicken', name: 'Peri Peri Noodles - Chicken', price: 210, veg: false },
      { id: 'noodles-burnt-garlic-veg', name: 'Burnt Garlic Noodles - Veg', price: 160, veg: true },
      { id: 'noodles-burnt-garlic-egg', name: 'Burnt Garlic Noodles - Egg', price: 180, veg: false },
      { id: 'noodles-burnt-garlic-chicken', name: 'Burnt Garlic Noodles - Chicken', price: 210, veg: false },
      { id: 'noodles-chilli-garlic-veg', name: 'Chilli Garlic Noodles - Veg', price: 170, veg: true },
      { id: 'noodles-chilli-garlic-egg', name: 'Chilli Garlic Noodles - Egg', price: 190, veg: false },
      { id: 'noodles-chilli-garlic-chicken', name: 'Chilli Garlic Noodles - Chicken', price: 220, veg: false },
      { id: 'noodles-triple-hakka-veg', name: 'Triple Hakka Noodles (With Soup) - Veg', price: 180, veg: true },
      { id: 'noodles-triple-hakka-egg', name: 'Triple Hakka Noodles (With Soup) - Egg', price: 200, veg: false },
      { id: 'noodles-triple-hakka-chicken', name: 'Triple Hakka Noodles (With Soup) - Chicken', price: 230, veg: false },
      { id: 'noodles-triple-schezwan-veg', name: 'Triple Schezwan Noodles (With Soup) - Veg', price: 190, veg: true },
      { id: 'noodles-triple-schezwan-egg', name: 'Triple Schezwan Noodles (With Soup) - Egg', price: 220, veg: false },
      { id: 'noodles-triple-schezwan-chicken', name: 'Triple Schezwan Noodles (With Soup) - Chicken', price: 240, veg: false },
      { id: 'noodles-manchurian-veg', name: 'Manchurian Noodles (With Soup) - Veg', price: 200, veg: true },
      { id: 'noodles-manchurian-chicken', name: 'Manchurian Noodles (With Soup) - Chicken', price: 230, veg: false },
      { id: 'noodles-chilliking-special-veg', name: 'Chilliking Spl Noodles (With Soup) - Veg', price: 200, veg: true },
      { id: 'noodles-chilliking-special-egg', name: 'Chilliking Spl Noodles (With Soup) - Egg', price: 220, veg: false },
      { id: 'noodles-chilliking-special-chicken', name: 'Chilliking Spl Noodles (With Soup) - Chicken', price: 250, veg: false }
    ]
  },
  {
    category: 'Fried Rice',
    items: [
      { id: 'rice-fried-veg', name: 'Fried Rice - Veg', price: 140, veg: true },
      { id: 'rice-fried-egg', name: 'Fried Rice - Egg', price: 160, veg: false },
      { id: 'rice-fried-chicken', name: 'Fried Rice - Chicken', price: 180, veg: false },
      { id: 'rice-schezwan-veg', name: 'Schezwan Rice - Veg', price: 150, veg: true },
      { id: 'rice-schezwan-egg', name: 'Schezwan Rice - Egg', price: 170, veg: false },
      { id: 'rice-schezwan-chicken', name: 'Schezwan Rice - Chicken', price: 190, veg: false },
      { id: 'rice-peri-peri-veg', name: 'Peri Peri Rice - Veg', price: 160, veg: true },
      { id: 'rice-peri-peri-egg', name: 'Peri Peri Rice - Egg', price: 180, veg: false },
      { id: 'rice-peri-peri-chicken', name: 'Peri Peri Rice - Chicken', price: 200, veg: false },
      { id: 'rice-burnt-garlic-veg', name: 'Burnt Garlic Rice - Veg', price: 160, veg: true },
      { id: 'rice-burnt-garlic-egg', name: 'Burnt Garlic Rice - Egg', price: 180, veg: false },
      { id: 'rice-burnt-garlic-chicken', name: 'Burnt Garlic Rice - Chicken', price: 200, veg: false },
      { id: 'rice-chilli-garlic-veg', name: 'Chilli Garlic Rice - Veg', price: 170, veg: true },
      { id: 'rice-chilli-garlic-egg', name: 'Chilli Garlic Rice - Egg', price: 190, veg: false },
      { id: 'rice-chilli-garlic-chicken', name: 'Chilli Garlic Rice - Chicken', price: 210, veg: false },
      { id: 'rice-triple-veg', name: 'Triple Fried Rice (With Soup) - Veg', price: 180, veg: true },
      { id: 'rice-triple-egg', name: 'Triple Fried Rice (With Soup) - Egg', price: 200, veg: false },
      { id: 'rice-triple-chicken', name: 'Triple Fried Rice (With Soup) - Chicken', price: 220, veg: false },
      { id: 'rice-triple-schezwan-veg', name: 'Triple Schezwan Rice (With Soup) - Veg', price: 190, veg: true },
      { id: 'rice-triple-schezwan-egg', name: 'Triple Schezwan Rice (With Soup) - Egg', price: 210, veg: false },
      { id: 'rice-triple-schezwan-chicken', name: 'Triple Schezwan Rice (With Soup) - Chicken', price: 230, veg: false },
      { id: 'rice-manchurian-veg', name: 'Manchurian Rice (With Soup) - Veg', price: 200, veg: true },
      { id: 'rice-manchurian-chicken', name: 'Manchurian Rice (With Soup) - Chicken', price: 220, veg: false },
      { id: 'rice-chilliking-special-veg', name: 'Chilliking Spl Rice (With Soup) - Veg', price: 200, veg: true },
      { id: 'rice-chilliking-special-egg', name: 'Chilliking Spl Rice (With Soup) - Egg', price: 220, veg: false },
      { id: 'rice-chilliking-special-chicken', name: 'Chilliking Spl Rice (With Soup) - Chicken', price: 250, veg: false },
      { id: 'rice-combination-hakka-veg', name: 'Combination Hakka - Veg', price: 150, veg: true },
      { id: 'rice-combination-hakka-egg', name: 'Combination Hakka - Egg', price: 170, veg: false },
      { id: 'rice-combination-hakka-chicken', name: 'Combination Hakka - Chicken', price: 190, veg: false },
      { id: 'rice-combination-schezwan-veg', name: 'Combination Schezwan - Veg', price: 160, veg: true },
      { id: 'rice-combination-schezwan-egg', name: 'Combination Schezwan - Egg', price: 180, veg: false },
      { id: 'rice-combination-schezwan-chicken', name: 'Combination Schezwan - Chicken', price: 200, veg: false }
    ]
  },
  {
    category: 'Add-ons',
    items: [
      { id: 'addon-chinese-omelette', name: 'Chinese Omelette', price: 20, veg: false },
      { id: 'addon-veg-triple-gravy', name: 'Veg Triple Gravy', price: 40, veg: true },
      { id: 'addon-chicken-triple-gravy', name: 'Chicken Triple Gravy', price: 50, veg: false },
      { id: 'addon-schezwan-chutney', name: 'Schezwan Chutney', price: 10, veg: true },
      { id: 'addon-extra-fried-noodles', name: 'Extra Fried Noodles', price: 10, veg: true },
      { id: 'addon-extra-timepass', name: 'Extra Timepass', price: 30, veg: true }
    ]
  },
  {
    category: 'Beverages',
    items: [
      { id: 'bev-water-1l', name: 'Water Bottle (1 Ltr)', price: 20, veg: true },
      { id: 'bev-coke-200ml', name: 'Coke / Thums Up / Sprite (200 ml)', price: 25, veg: true },
      { id: 'bev-golisoda', name: 'Golisoda', price: 40, veg: true }
    ]
  },
  {
    category: 'Desserts',
    items: [
      { id: 'dessert-brownie', name: 'Chocolate Brownie', price: 60, veg: false },
      { id: 'dessert-brownie-icecream', name: 'Brownie With Ice Cream', price: 90, veg: false }
    ]
  },
  {
    category: 'Burgers',
    items: [
      { id: 'burger-classic-veggie-2', name: 'Classic Veggie (2 for ₹120)', price: 120, veg: true, quantityNote: '2 burgers' },
      { id: 'burger-classic-chicken-2', name: 'Classic Chicken (2 for ₹140)', price: 140, veg: false, quantityNote: '2 burgers' },
      { id: 'burger-aloo-tikki-2', name: 'Aloo Tikki (2 for ₹99)', price: 99, veg: true, quantityNote: '2 burgers' },
      { id: 'burger-chicken-surprise-2', name: 'Chicken Surprise (2 for ₹99)', price: 99, veg: false, quantityNote: '2 burgers' },
      { id: 'burger-supreme-veggie', name: 'Supreme Veggie', price: 150, veg: true },
      { id: 'burger-supreme-chicken', name: 'Supreme Chicken', price: 160, veg: false },
      { id: 'burger-veg-maharaja', name: 'Veg Maharaja', price: 219, veg: true },
      { id: 'burger-chicken-maharaja', name: 'Chicken Maharaja', price: 259, veg: false },
      { id: 'burger-meal-classic-veggie', name: 'Meal - Classic Veggie', price: 170, veg: true },
      { id: 'burger-meal-classic-chicken', name: 'Meal - Classic Chicken', price: 180, veg: false },
      { id: 'burger-chicken-kings-combo', name: "Chicken King's Combo", price: 399, veg: false, description: '4 Chicken Surprise Burgers, 8 pcs Chicken Nuggets, 4 Coke, 1 Dip' },
      { id: 'burger-veg-kings-combo', name: "Veg King's Combo", price: 379, veg: true, description: '4 Aloo Tikki Burgers, 8 pcs Cheese Corn Nuggets, 4 Coke, 1 Dip' }
    ]
  },
  {
    category: 'Fries',
    items: [
      { id: 'fries-french', name: 'French Fries', price: 100, veg: true },
      { id: 'fries-peri-peri', name: 'Peri Peri Fries', price: 120, veg: true },
      { id: 'fries-cheesy', name: 'Cheesy Fries', price: 130, veg: true },
      { id: 'fries-loaded', name: 'Loaded Fries', price: 150, veg: true }
    ]
  },
  {
    category: 'Sides',
    items: [
      { id: 'side-cheese-corn-nuggets', name: 'Cheese Corn Nuggets (8 pcs)', price: 110, veg: true },
      { id: 'side-chicken-nuggets', name: 'Chicken Nuggets (8 pcs)', price: 150, veg: false },
      { id: 'side-hot-spicy-wings', name: 'Hot & Spicy Wings (6 pcs)', price: 250, veg: false },
      { id: 'side-peri-peri-chicken-strips', name: 'Peri Peri Chicken Strips (2 pcs)', price: 85, veg: false },
      { id: 'side-chicken-popcorns', name: 'Chicken Popcorns (12 pcs)', price: 100, veg: false }
    ]
  },
  {
    category: 'Coolers',
    items: [
      { id: 'cooler-fresh-lime', name: 'Fresh Lime Soda / Water', price: 70, veg: true },
      { id: 'cooler-virgin-mojito', name: 'Virgin Mojito Cooler', price: 85, veg: true },
      { id: 'cooler-ocean-blue', name: 'Ocean Blue Cooler', price: 85, veg: true },
      { id: 'cooler-chilli-guava', name: 'Chilli Guava Cooler', price: 85, veg: true },
      { id: 'cooler-watermelon-mint', name: 'Water Melon Mint Cooler', price: 90, veg: true }
    ]
  },
  {
    category: 'Milkshakes',
    items: [
      { id: 'shake-vanilla', name: 'Vanilla Milkshake', price: 90, veg: true },
      { id: 'shake-butterscotch', name: 'Butterscotch Milkshake', price: 95, veg: true },
      { id: 'shake-strawberry', name: 'Strawberry Milkshake', price: 95, veg: true },
      { id: 'shake-oreo', name: 'Oreo Milkshake', price: 115, veg: true },
      { id: 'shake-rose', name: 'Rose Milkshake', price: 100, veg: true }
    ]
  },
  {
    category: 'Cold Coffee',
    items: [
      { id: 'coffee-cold', name: 'Cold Coffee', price: 70, veg: true },
      { id: 'coffee-thick', name: 'Thick Cold Coffee', price: 75, veg: true },
      { id: 'coffee-thick-chocolate', name: 'Thick Cold Chocolate', price: 75, veg: true },
      { id: 'coffee-hazelnut', name: 'Hazelnut Cold Coffee', price: 85, veg: true }
    ]
  }
];

export const TABLES = 10;
'''
path = "/mnt/data/menu.js"
with open(path, "w", encoding="utf-8") as f:
    f.write(content)
print(path)
