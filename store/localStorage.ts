// utils/localStorage.ts
export const loadCartState = () => {
	if (typeof window === 'undefined') return undefined; // ✅ no-op on server

	try {
		const serializedState = localStorage.getItem('cart');
		if (!serializedState) return undefined;
		return JSON.parse(serializedState);
	} catch (err) {
		console.error('Error loading cart from localStorage', err);
		return undefined;
	}
};

export const saveCartState = (state: any) => {
	if (typeof window === 'undefined') return; // ✅ no-op on server

	try {
		localStorage.setItem('cart', JSON.stringify(state));
	} catch (err) {
		console.error('Error saving cart to localStorage', err);
	}
};

// // utils/localStorage.ts
// export const loadCartState = () => {
//   try {
//     const serializedState = localStorage.getItem("cart");
//     if (!serializedState) return undefined;
//     return JSON.parse(serializedState);
//   } catch (err) {
//     console.error("Error loading cart from localStorage", err);
//     return undefined;
//   }
// };

// export const saveCartState = (state: any) => {
//   try {
//     localStorage.setItem("cart", JSON.stringify(state));
//   } catch (err) {
//     console.error("Error saving cart to localStorage", err);
//   }
// };
