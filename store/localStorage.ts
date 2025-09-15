// utils/localStorage.ts
export const loadCartState = () => {
  try {
    const serializedState = localStorage.getItem("cart");
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Error loading cart from localStorage", err);
    return undefined;
  }
};

export const saveCartState = (state: any) => {
  try {
    localStorage.setItem("cart", JSON.stringify(state));
  } catch (err) {
    console.error("Error saving cart to localStorage", err);
  }
};
