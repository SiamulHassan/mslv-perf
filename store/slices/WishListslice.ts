import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type wishItem = {
	id: string;
	name: string;
	size: string[];
	color: string[];
	qty: number;
	price: number;
	img: any;
	categoryId: any;
};

type wishState = {
	success: boolean;
	userType: 'guest' | 'user';
	subTotal: number;
	total: number;
	vat: number;
	discount: number;
	shipping: number;
	totalItems: number;
	items: wishItem[];
};

// ✅ Guard localStorage usage
let initialItems: wishItem[] = [];

if (typeof window !== 'undefined') {
	try {
		const stored = localStorage.getItem('wishlist');
		if (stored) initialItems = JSON.parse(stored);
	} catch (err) {
		console.error('Failed to load wishlist:', err);
	}
}

const initialState: wishState = {
	success: true,
	userType: 'guest',
	subTotal: 0,
	total: 0,
	vat: 0,
	discount: 0,
	shipping: 0,
	totalItems: initialItems.length,
	items: initialItems,
};

const WishListSlice = createSlice({
	name: 'wish',
	initialState,
	reducers: {
		addTowish: (state, action: PayloadAction<wishItem>) => {
			const existingItem = state.items.find(
				item => item.id === action.payload.id
			);

			if (existingItem) {
				existingItem.qty += action.payload.qty;
			} else {
				state.items.push(action.payload);
			}

			state.totalItems = state.items.reduce((sum, item) => sum + item.qty, 0);
			state.subTotal = state.items.reduce(
				(sum, item) => sum + item.price * item.qty,
				0
			);
			state.total =
				state.subTotal + state.vat + state.shipping - state.discount;

			// ✅ Only persist in browser
			if (typeof window !== 'undefined') {
				localStorage.setItem('wishlist', JSON.stringify(state.items));
			}
		},

		removeFromwish: (state, action: PayloadAction<{ id: string }>) => {
			state.items = state.items.filter(item => item.id !== action.payload.id);
			state.totalItems = state.items.reduce((sum, item) => sum + item.qty, 0);
			state.subTotal = state.items.reduce(
				(sum, item) => sum + item.price * item.qty,
				0
			);
			state.total =
				state.subTotal + state.vat + state.shipping - state.discount;

			if (typeof window !== 'undefined') {
				localStorage.setItem('wishlist', JSON.stringify(state.items));
			}
		},

		clearwish: state => {
			state.items = [];
			state.subTotal = 0;
			state.total = 0;
			state.totalItems = 0;

			if (typeof window !== 'undefined') {
				localStorage.removeItem('wishlist');
			}
		},

		updatewishItemqty: (
			state,
			action: PayloadAction<{ id: string; qty: number }>
		) => {
			const item = state.items.find(i => i.id === action.payload.id);
			if (item) {
				item.qty = action.payload.qty;

				if (item.qty <= 0) {
					state.items = state.items.filter(i => i.id !== item.id);
				}
			}

			state.totalItems = state.items.reduce((sum, i) => sum + i.qty, 0);
			state.subTotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
			state.total =
				state.subTotal + state.vat + state.shipping - state.discount;

			if (typeof window !== 'undefined') {
				localStorage.setItem('wishlist', JSON.stringify(state.items));
			}
		},
	},
});

export const { addTowish, clearwish, removeFromwish, updatewishItemqty } =
	WishListSlice.actions;
export default WishListSlice.reducer;

// // features/wish/wishSlice.ts
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// type wishItem = {
//   id: string;
//   name: string;
//   size: string[];
//   color: string[];
//   qty: number;
//   price: number;
//   img: any;
//   categoryId: any;
// };

// type wishState = {
//   success: boolean;
//   userType: "guest" | "user";
//   subTotal: number;
//   total: number;
//   vat: number;
//   discount: number;
//   shipping: number;
//   totalItems: number;
//   items: wishItem[];
// };

// const initialItems: wishItem[] = JSON.parse(localStorage.getItem("wishlist") || "[]");

// const initialState: wishState = {
//   success: true,
//   userType: "guest",
//   subTotal: 0,
//   total: 0,
//   vat: 0,
//   discount: 0,
//   shipping: 0,
//   totalItems: initialItems.length,
//   items: initialItems,
// };

// const WishListSlice = createSlice({
//   name: "wish",
//   initialState,
//   reducers: {
//     addTowish: (state, action: PayloadAction<wishItem>) => {
//       const existingItem = state.items.find((item) => item.id === action.payload.id);

//       if (existingItem) {
//         existingItem.qty += action.payload.qty;
//       } else {
//         state.items.push(action.payload);
//       }

//       state.totalItems = state.items.reduce((sum, item) => sum + item.qty, 0);
//       state.subTotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
//       state.total = state.subTotal + state.vat + state.shipping - state.discount;

//       localStorage.setItem("wishlist", JSON.stringify(state.items)); // ✅ persist
//     },

//     removeFromwish: (state, action: PayloadAction<{ id: string }>) => {
//       state.items = state.items.filter(item => item.id !== action.payload.id);
//       state.totalItems = state.items.reduce((sum, item) => sum + item.qty, 0);
//       state.subTotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
//       state.total = state.subTotal + state.vat + state.shipping - state.discount;

//       localStorage.setItem("wishlist", JSON.stringify(state.items));
//     },

//     clearwish: (state) => {
//       state.items = [];
//       state.subTotal = 0;
//       state.total = 0;
//       state.totalItems = 0;

//       localStorage.removeItem("wishlist");
//     },

//     updatewishItemqty: (
//       state,
//       action: PayloadAction<{ id: string; qty: number }>
//     ) => {
//       const item = state.items.find((i) => i.id === action.payload.id);
//       if (item) {
//         item.qty = action.payload.qty;

//         // remove if qty becomes 0
//         if (item.qty <= 0) {
//           state.items = state.items.filter((i) => i.id !== item.id);
//         }
//       }

//       // update totals
//       state.totalItems = state.items.reduce((sum, i) => sum + i.qty, 0);
//       state.subTotal = state.items.reduce(
//         (sum, i) => sum + i.price * i.qty,
//         0
//       );
//       state.total =
//         state.subTotal + state.vat + state.shipping - state.discount;
//     },
//   },
// });

// export const {
//   addTowish,
//   clearwish,
//   removeFromwish,
//   updatewishItemqty,
// } = WishListSlice.actions;
// export default WishListSlice.reducer;
