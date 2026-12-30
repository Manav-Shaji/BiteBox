# BiteBox

BiteBox is a food-menu practice project built with React and Vite. It uses
Redux Toolkit and React Router, with its own CSS rather than Bootstrap.

## Run the project

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Check the project with:

```bash
npm run lint
npm run build
```

## Where to find things

| Location | Purpose |
| --- | --- |
| `src/main.jsx` | Starts React, provides Redux, and sets up React Router. |
| `src/App.jsx` | Connects menu, favourites, details, cart, checkout, and account routes. |
| `src/pages/` | Pages for menu browsing, food details, cart, checkout, and accounts. |
| `src/components/` | Food cards, search, filters, sorting, cart items, navigation, and footer. |
| `src/data/foods.js` | Starter food menu. |
| `src/redux/` | Food, user, and theme state, plus the Redux store. |
| `src/utils/formatCurrency.js` | Formats prices for display. |
| `src/index.css` | App styles. |

## How the app works

1. `src/main.jsx` provides the Redux store and router.
2. `src/App.jsx` connects each URL to its page and keeps the shared cart state.
3. Menu actions update Redux food and favourites state; cart actions update the cart.
4. The Redux store saves menu and account-related state in `localStorage`. The cart is saved separately by `App`.
5. Cart and checkout pages receive cart data and actions through props.

## React concepts to notice

- Components build the menu, food cards, cart, and other pages.
- Props pass shared data and event handlers to child components.
- `useState` keeps the cart in the app while it is open.
- Redux shares the menu and favourites between pages.
- React Router connects URLs to page components.

> Demo only: account information stored in this browser is not real security and must not be used for real accounts.

## Food photo credits

See [replacement photo credits](public/food-photos/credits.md) for the three locally hosted replacement photos.
