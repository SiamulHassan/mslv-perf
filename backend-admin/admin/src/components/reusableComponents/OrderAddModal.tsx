'use client'
import { useAddOrderMutation, useGetProductsQuery, useGetUsersQuery } from '@/app/store/services/commonApi';
import { MapPin, Package, Plus, Trash2, User } from 'lucide-react';
import React, { useState } from 'react'
import { Bounce, toast } from 'react-toastify';

const OrderAddModal = ({ setShowForm }: any) => {

  const { data: allUser } = useGetUsersQuery()
  const { data: allProducts } = useGetProductsQuery({ type: 'all' })

  const [order, { isLoading }] = useAddOrderMutation()

  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
console.log("selected",selectedUser)
  const handleSelectUser = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const userId = e.target.value;
    const user = allUser?.users.find((u: any) => u.id === userId);

    if (user) {
      setSelectedUser(user);

      setOrderForm((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          name: user.name || "",
          userId : user.id || "",
          phone: user.phone || "",
          email: user.email || "",
          district: user.district || "",
          thana: user.thana || "",
          area: user.area || "",
          address: user.address || "",
        },
      }));
    }
  };

  const handleSelectProduct = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const productId = e.target.value;
    const product = allProducts?.doc.find((p: any) => p.id === productId);

    if (product) {
      setSelectedProduct(product);

      // update first item in orderForm with product data
      const newItems = [...orderForm.items];
      newItems[0] = {
        ...newItems[0],
        id: product.id,
        name: product.name,
        image: product.images[0],
        price: product.sellPrice,
      };
      setOrderForm({ ...orderForm, items: newItems });
    }
  };
  const [orders, setOrders] = useState([]);
  const [orderForm, setOrderForm] = useState({
    items: [{
      userId: '',
      name: '',
      image: '',
      id: '',
      qty: 1,
      price: 0,
      vat: 15
    }],
    discount: 0,
    note: '',
    courier: '',
    address: {
      name: '',
      phone: '',
      email: '',
      district: '',
      thana: '',
      area: '',
      address: ''
    }
  });

  const calculateTotals = (items: any, discount = 0) => {
    console.log(items)
    const subTotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const vat = items.reduce((sum, item) => sum + (item.price * item.qty * item.vat / 100), 0);
    const total = subTotal + vat - discount;

    return { subTotal, vat, total };
  };

  const addItem = () => {
    setOrderForm({
      ...orderForm,
      items: [...orderForm.items, {
        name: '',
        userId: '',
        image: '',
        id: '',
        qty: 1,
        price: 0,
        vat: 15
      }]
    });
  };

  const removeItem = (index) => {
    const newItems = orderForm.items.filter((_, i) => i !== index);
    setOrderForm({ ...orderForm, items: newItems });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...orderForm.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setOrderForm({ ...orderForm, items: newItems });
  };

  const updateAddress = (field, value) => {
    setOrderForm({
      ...orderForm,
      address: { ...orderForm.address, [field]: value }
    });
  };

  const submitOrder = async () => {
    // Generate IDs for items that don't have them
    const itemsWithIds = orderForm.items?.map((item: any) => ({
      ...item,
      id: item.id || selectedProduct?.id,
      price: parseFloat(item.price) || selectedProduct?.sellPrice,
      qty: parseInt(item.qty) || 1,
      vat: parseFloat(item.vat) || 15
    }));

    const { subTotal, vat, total } = calculateTotals(itemsWithIds, (orderForm?.discount) || 0);

    const newOrder = {
      items: itemsWithIds,
      total: Math.round(total),
      subTotal: Math.round(subTotal),
      vat: Math.round(vat),
      returnAmount: 0,
      isPaid: false,
      paidAmount: 0,
      dueAmount: Math.round(total),
      discount: (orderForm.discount) || 0,
      status: "order-placed",
      orderDate: new Date().toISOString(),
      isCancelled: false,
      isDelivered: false,
      note: orderForm.note,
      courier: orderForm.courier,
      address: orderForm.address,
      image: selectedProduct?.images[0],
       userId : selectedUser?.id,
    };

    setOrders([...orders, newOrder]);

    // Reset form
    setOrderForm({
      items: [{
        name: '',
        userId: '',
        image: '',
        id: '',
        qty: 1,
        price: 0,
        vat: 15
      }],
      discount: 0,
      note: '',
      courier: '',
      address: {
        name: '',
        phone: '',
        email: '',
        district: '',
        thana: '',
        area: '',
        address: ''
      }
    });
    console.log("newOrder",newOrder)
    console.log("orderForm", orderForm)

    try {
      const res = await order(newOrder).unwrap();
      console.log("res", res);
      if (res) {
        toast.success(`${res.message}`, {
          position: "top-right",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: false,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
      }
    } catch (error) {
      if (error) {
        toast.error(`${error}`, {
          position: "top-right",
          autoClose: 1000,
          hideProgressBar: false,
          closeOnClick: false,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
      }
    }

  };

  // Calculate order summary values for the form
  const { subTotal, vat, total } = calculateTotals(orderForm.items, orderForm.discount);

  return (
    <div className='top-0 right-0 w-full h-[100vh] inset-0 overflow-y-auto bg-insetBgColor fixed z-[500] py-10 '>
      <div className="max-w-6xl bg-gray-100 p-6 m-auto relative z-[1000]">

        {/* Order Form Modal */}
        <div className="rounded-lg w-full ">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primaryTextColor">Add New Order</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            {/* Items Section */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Package size={20} />
                  Order Items
                </h3>
                <button
                  onClick={addItem}
                  className="bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer"
                >
                  <Plus size={16} />
                  Add Item
                </button>
              </div>

              {orderForm.items.map((item, index) => (
                <div key={index} className=" p-4 rounded-lg mb-4">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-medium">Item #{index + 1}</h4>
                    {orderForm.items.length > 1 && (
                      <button
                        onClick={() => removeItem(index)}
                        className="text-cancelColor hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Product Name</label>
                      <select
                        className="w-full p-2 border rounded-lg outline-none"
                        onChange={handleSelectProduct}
                      >
                        <option value="" hidden>...Select Product</option>
                        {allProducts?.doc.map((items: any) => (
                          <option key={items.id} value={items.id}>
                            {items.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Image URL</label>
                      <input
                        type="url"
                        value={selectedProduct?.images[0] || item.image}
                        onChange={(e) => updateItem(index, 'image', e.target.value)}
                        className="w-full p-2 border rounded-lg outline-none"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Quantity</label>
                      <input
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) => updateItem(index, 'qty', e.target.value)}
                        className="w-full p-2 border rounded-lg outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Price (৳)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={selectedProduct?.sellPrice ?? selectedProduct?.regulerPrice ?? item.price}
                        onChange={(e) => updateItem(index, 'price', e.target.value)}
                        className="w-full p-2 border rounded-lg outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">VAT (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={item.vat}
                        onChange={(e) => updateItem(index, 'vat', e.target.value)}
                        className="w-full p-2 border rounded-lg outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Product ID</label>
                      <input
                        type="text"
                        value={selectedProduct?.id || item.id}
                        onChange={(e) => updateItem(index, 'id', e.target.value)}
                        className="w-full p-2 border rounded-lg outline-none"
                        placeholder="Auto-generated if empty"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Customer Information */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <User size={20} />
                Customer Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <select
                    className="w-full p-2 border rounded-lg outline-none"
                    onChange={handleSelectUser}
                  >
                    <option value="" hidden>...Select User</option>
                    {allUser?.users.map((user: any) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={orderForm.address.phone}
                    onChange={(e) => updateAddress('phone', e.target.value)}
                    className="w-full p-2 border rounded-lg outline-none"
                    placeholder="+8801711000000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    value={orderForm.address.email}
                    onChange={(e) => updateAddress('email', e.target.value)}
                    className="w-full p-2 border rounded-lg outline-none"
                    placeholder="example@gmail.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">District</label>
                  <select
                    value={orderForm.address.district}
                    onChange={(e) => updateAddress('district', e.target.value)}
                    className="w-full p-2 border rounded-lg outline-none"
                  >
                    <option>Dhaka</option>
                    <option>Chittagong</option>
                    <option>Sylhet</option>
                    <option>Rajshahi</option>
                    <option>Khulna</option>
                    <option>Barisal</option>
                    <option>Rangpur</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Thana</label>
                  <input
                    type="text"
                    value={orderForm.address.thana}
                    onChange={(e) => updateAddress('thana', e.target.value)}
                    className="w-full p-2 border rounded-lg outline-none"
                    placeholder="Pallabi"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Area</label>
                  <input
                    type="text"
                    value={orderForm.address.area}
                    onChange={(e) => updateAddress('area', e.target.value)}
                    className="w-full p-2 border rounded-lg outline-none"
                    placeholder="Mirpur"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium mb-1">Full Address</label>
                <textarea
                  value={orderForm.address.address}
                  onChange={(e) => updateAddress('address', e.target.value)}
                  className="w-full p-2 border rounded-lg outline-none"
                  rows={2}
                  placeholder="J/A - road-04, block-E, Mirpur, Dhaka-12"
                />
              </div>
            </div>

            {/* Order Details */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <MapPin size={20} />
                Order Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Courier</label>
                  <select
                    value={orderForm.courier}
                    onChange={(e) => setOrderForm({ ...orderForm, courier: e.target.value })}
                    className="w-full p-2 border rounded-lg outline-none"
                  >
                    <option value="" hidden>...Select</option>
                    <option>Pathao</option>
                    <option>Steadfast</option>
                    <option>RedX</option>
                    <option>SA Paribahan</option>
                    <option>Sundarban</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Discount (৳)</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={orderForm.discount}
                    onChange={(e) => setOrderForm({ ...orderForm, discount: Number(e.target.value) })}
                    className="w-full p-2 border rounded-lg outline-none"
                  />
                </div>

              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium mb-1">Special Note</label>
                <textarea
                  value={orderForm.note}
                  onChange={(e) => setOrderForm({ ...orderForm, note: e.target.value })}
                  className="w-full p-2 border rounded-lg outline-none"
                  rows={2}
                  placeholder="Please deliver after 5 PM"
                />
              </div>
            </div>

            {/* Order Summary */}
            <div className=" mb-6">
              <h3 className="text-lg font-semibold mb-3">Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>৳{subTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>VAT:</span>
                  <span>৳{vat}</span>
                </div>
                {orderForm.discount > 0 && (
                  <div className="flex justify-between text-doneColor">
                    <span>Discount:</span>
                    <span>-৳{orderForm.discount}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>৳{total}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowForm(false)}
                className="px-6 py-2 border bg-white hover:bg-black hover:text-white duration-200 cursor-pointer border-gray-300 rounded-lg transition-colors"
              >
                Cancel
              </button>
              {/* Action Buttons */}
              <div className="flex justify-end gap-4">
                <button
                  disabled={isLoading}
                  onClick={submitOrder}
                  className="px-6 py-2 bg-commonBtnBg hover:bg-commonBtnBgHover duration-200 cursor-pointer text-white rounded-lg transition-colors w-[160px] h-[42px]"
                >
                  {
                    isLoading ? (
                      <span className='loader' />
                    ) : (
                      'Create Order'
                    )
                  }
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderAddModal