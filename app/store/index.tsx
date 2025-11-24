// src/store/index.ts
import { createStore, applyMiddleware, compose } from "redux";
import rootReducer from "./reducers";

const localStorageMiddleware = (store: any) => (next: any) => (action: any) => {
   const result = next(action);
   const cartActions = [
      "ADD_TO_CART",
      "REMOVE_FROM_CART",
      "UPDATE_QUANTITY",
      "INCREMENT_QUANTITY",
      "DECREMENT_QUANTITY",
      "CLEAR_CART",
   ];

   if (cartActions.includes(action.type) && typeof window !== "undefined") {
      const state = store.getState();
      localStorage.setItem("cart", JSON.stringify(state.cart.items));
   }
``
   return result;
};

const composeEnhancers =
   (typeof window !== "undefined" &&
      (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
   compose;
const store = createStore(
   rootReducer,
   composeEnhancers(applyMiddleware(localStorageMiddleware))
);

export type AppDispatch = typeof store.dispatch;
export default store;
