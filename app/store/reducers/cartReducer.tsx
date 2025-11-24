import { CartState, CartItem } from "../types";
import {
   CartActionTypes,
   INIT_CART,
   ADD_TO_CART,
   REMOVE_FROM_CART,
   UPDATE_QUANTITY,
   INCREMENT_QUANTITY,
   DECREMENT_QUANTITY,
   CLEAR_CART,
} from "../actions/cartActions";
const initialState: CartState = {
   items: [],
   loading: false,
};
const cartReducer = (
   state = initialState,
   action: CartActionTypes
): CartState => {
   switch (action.type) {
      case INIT_CART:
         return {
            ...state,
            items: action.payload,
         };

      case ADD_TO_CART: {
         const existingItem = state.items.find(
            (item) => item.id === action.payload.id
         );
         let newItems: CartItem[];
         if (existingItem) {
            newItems = state.items.map((item) =>
               item.id === action.payload.id
                  ? {
                       ...item,
                       quantity: item.quantity + (action.payload.quantity || 1),
                    }
                  : item
            );
         } else {
            newItems = [
               ...state.items,
               {
                  ...action.payload,
                  quantity: action.payload.quantity || 1,
               },
            ];
         }

         return {
            ...state,
            items: newItems,
         };
      }

      case REMOVE_FROM_CART: {
         const newItems = state.items.filter(
            (item) => item.id !== action.payload
         );
         return {
            ...state,
            items: newItems,
         };
      }

      case UPDATE_QUANTITY: {
         const newItems = state.items.map((item) =>
            item.id === action.payload.id
               ? {
                    ...item,
                    quantity: Math.max(
                       1,
                       Math.min(99, action.payload.quantity)
                    ),
                 }
               : item
         );

         return {
            ...state,
            items: newItems,
         };
      }

      case INCREMENT_QUANTITY: {
         const newItems = state.items.map((item) =>
            item.id === action.payload && item.quantity < 99
               ? { ...item, quantity: item.quantity + 1 }
               : item
         );

         return {
            ...state,
            items: newItems,
         };
      }

      case DECREMENT_QUANTITY: {
         const newItems = state.items.map((item) =>
            item.id === action.payload && item.quantity > 1
               ? { ...item, quantity: item.quantity - 1 }
               : item
         );

         return {
            ...state,
            items: newItems,
         };
      }

      case CLEAR_CART:
         return {
            ...state,
            items: [],
         };

      default:
         return state;
   }
};

export default cartReducer;
