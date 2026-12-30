export const foods = [
  { id: 1, name: "Classic Cheeseburger", category: "Burger", price: 249, rating: 4.6, isAvailable: true, isVeg: false, description: "A flame-grilled beef patty with cheddar, lettuce, tomato, and house sauce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Margherita Pizza", category: "Pizza", price: 299, rating: 4.7, isAvailable: true, isVeg: true, description: "Tomato, fresh mozzarella, basil, and olive oil on a crisp sourdough crust.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Creamy Alfredo Pasta", category: "Pasta", price: 279, rating: 4.5, isAvailable: true, isVeg: true, description: "Fettuccine folded through a creamy parmesan and garlic sauce.", image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Garden Caesar Salad", category: "Salad", price: 219, rating: 4.3, isAvailable: true, isVeg: true, description: "Romaine, parmesan, croutons, and peppery Caesar dressing.", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Chocolate Brownie", category: "Dessert", price: 169, rating: 4.8, isAvailable: true, isVeg: true, description: "A warm dark chocolate brownie finished with cocoa and sea salt.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Strawberry Milkshake", category: "Beverage", price: 149, rating: 4.4, isAvailable: true, isVeg: true, description: "Ripe strawberries blended with vanilla ice cream and chilled milk.", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=900&q=85" },
  { id: 7, name: "Pepperoni Pizza", category: "Pizza", price: 399, rating: 4.8, isAvailable: true, isVeg: false, description: "Mozzarella, tomato sauce, and crisp pepperoni rounds.", image: "/food-photos/pepperoni-pizza.webp" },
  { id: 8, name: "Veggie Supreme Burger", category: "Burger", price: 199, rating: 4.2, isAvailable: true, isVeg: true, description: "A spiced vegetable patty with grilled peppers, lettuce, and relish.", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=85" },
  { id: 9, name: "Chicken Alfredo", category: "Pasta", price: 329, rating: 4.6, isAvailable: true, isVeg: false, description: "Fettuccine, sliced roast chicken, parmesan, and creamy garlic sauce.", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85" },
  { id: 10, name: "Greek Salad", category: "Salad", price: 239, rating: 4.4, isAvailable: false, isVeg: true, description: "Cucumber, tomato, olives, onion, feta, and oregano dressing.", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85" },
  { id: 11, name: "Tiramisu", category: "Dessert", price: 229, rating: 4.9, isAvailable: true, isVeg: true, description: "Espresso-soaked sponge, mascarpone cream, and dark cocoa.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85" },
  { id: 12, name: "Iced Lemon Tea", category: "Beverage", price: 99, rating: 4.1, isAvailable: true, isVeg: true, description: "Fresh-brewed tea, lemon, and a lightly sweet finish.", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=900&q=85" },
  { id: 13, name: "Loaded Cheese Fries", category: "Sides", price: 189, rating: 4.5, isAvailable: true, isVeg: true, description: "Golden fries with cheddar sauce, herbs, and pickled jalapenos.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85" },
  { id: 14, name: "Garlic Bread", category: "Sides", price: 149, rating: 4.3, isAvailable: true, isVeg: true, description: "Toasted baguette brushed with garlic butter and parsley.", image: "/food-photos/garlic-bread.webp" },
  { id: 15, name: "BBQ Chicken Pizza", category: "Pizza", price: 449, rating: 4.7, isAvailable: false, isVeg: false, description: "Smoky barbecue sauce, roast chicken, onion, and mozzarella.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85" },
  { id: 16, name: "Paneer Tikka Pizza", category: "Pizza", price: 349, rating: 4.6, isAvailable: true, isVeg: true, description: "Spiced paneer, peppers, onion, and tandoori sauce.", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=85" },
  { id: 17, name: "Spicy Chicken Wings", category: "Sides", price: 299, rating: 4.6, isAvailable: true, isVeg: false, description: "Crispy wings glazed in house hot sauce with ranch dip.", image: "/food-photos/spicy-chicken-wings.webp" },
  { id: 18, name: "Roasted Veggie Wrap", category: "Sides", price: 189, rating: 4.2, isAvailable: false, isVeg: true, description: "Seasonal vegetables, greens, hummus, and herb dressing in a soft wrap.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85" },
  { id: 19, name: "Fish and Chips", category: "Sides", price: 399, rating: 4.5, isAvailable: true, isVeg: false, description: "Crisp battered fish, thick-cut fries, tartar sauce, and lemon.", image: "https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=900&q=85" },
  { id: 20, name: "Glazed Onion Rings", category: "Sides", price: 129, rating: 4.0, isAvailable: true, isVeg: true, description: "Crunchy onion rings with a sweet-smoky glaze and paprika salt.", image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=85" }
];

// Repair only the three old broken starter photo links in saved data.
const oldFoodImages = {
  7: "https://images.unsplash.com/photo-1628840042765-356cda213c4a?auto=format&fit=crop&w=900&q=85",
  14: "https://images.unsplash.com/photo-1573140401552-3fab0b24324f?auto=format&fit=crop&w=900&q=85",
  17: "https://images.unsplash.com/photo-1527477396000-e271df3b0b2a?auto=format&fit=crop&w=900&q=85",
};

export function restoreFoodImage(food) {
  const starter = foods.find((item) => item.id === food.id && item.name === food.name);
  if (starter && oldFoodImages[food.id] && oldFoodImages[food.id] === food.image) {
    return { ...food, image: starter.image };
  }
  return food;
}
