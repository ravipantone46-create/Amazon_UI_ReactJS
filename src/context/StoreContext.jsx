import { useMemo, useReducer } from 'react'
import { StoreContext } from './storeContext.js'

const initialState = {
  cart: [],
  wishlist: [],
  darkMode: false,
}

function storeReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find((item) => item.id === action.product.id)
      const cart = existing
        ? state.cart.map((item) =>
            item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...state.cart, { ...action.product, quantity: 1 }]
      return { ...state, cart }
    }
    case 'MOVE_TO_CART':
      return {
        ...state,
        wishlist: state.wishlist.filter((item) => item.id !== action.product.id),
        cart: state.cart.some((item) => item.id === action.product.id)
          ? state.cart.map((item) =>
              item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
            )
          : [...state.cart, { ...action.product, quantity: 1 }],
      }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.id !== action.id) }
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.id ? { ...item, quantity: Math.max(1, action.quantity) } : item,
          )
          .filter((item) => item.quantity > 0),
      }
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.some((item) => item.id === action.product.id)
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter((item) => item.id !== action.product.id)
          : [...state.wishlist, action.product],
      }
    }
    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState)

  const totals = useMemo(() => {
    const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const mrpTotal = state.cart.reduce((sum, item) => sum + item.mrp * item.quantity, 0)
    const shipping = subtotal > 499 || subtotal === 0 ? 0 : 49
    const tax = subtotal * 0.18
    const total = subtotal + shipping + tax
    return { itemCount, subtotal, mrpTotal, savings: mrpTotal - subtotal, shipping, tax, total }
  }, [state.cart])

  const value = useMemo(() => ({ ...state, totals, dispatch }), [state, totals])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
