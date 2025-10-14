import { Category, Order, OrderItem, Product } from '../../models/index.js';

const createDocument = async (body: any) => {
  const {
    userId,
    items,
    total,
    returnAmount = 0,
    vat,
    subTotal,
    couponId,
    address,
    discount = 0,
    courier,
    note,
    isAgreedWithTerms,
    paymentMethod,
  } = body;

  const order = await Order.create({
    userId: userId || null,
    total,
    returnAmount,
    vat,
    subTotal,
    couponCode: couponId || null,
    address,
    discount,
    courier,
    note,
    isPaid: false,
    paidAmount: 0,
    dueAmount: total,
    status: 'order-placed',
    isCancelled: false,
    isDelivered: false,
    isAgreedWithTerms,
    paymentMethod,
    orderDate: new Date(),
    trackingNumber: '000000', // Placeholder, will be replaced by hook
  });
  // ✅ Add order items
  if (items && items.length > 0) {
    for (const item of items) {
      await OrderItem.create({
        name: item.name,
        image: item.image,
        productId: item.id,
        qty: item.qty,
        price: item.price,
        totalPrice: item.totalPrice,
        vat: item.vat,
        orderId: order.id,
      });
    }
  }
  return order;
};

export default createDocument;
