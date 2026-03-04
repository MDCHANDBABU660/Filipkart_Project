import { ADD_TO_CART, REMOVE_TO_CART } from "./action";
const initialState = {
  cartItem: [],
};
const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART:
      return {
        ...state,
        cartItem: [...state.cartItem, action.payload],
      };
    case REMOVE_TO_CART:
      return {
        ...state,
        cartItem: state.cartItem.filter((item) => item.id !== action.payload),
      };
    default:
      return state;
  }
};
export default cartReducer;
