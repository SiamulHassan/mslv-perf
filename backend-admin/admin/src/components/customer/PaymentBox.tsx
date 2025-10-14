
const PaymentBox = () => {
  const payments = [
    { id: 1, name: "bKash", number: "0123456789", color: "text-pink-500" },
    { id: 2, name: "Rocket", number: "0123456789", color: "text-purple-500" },
    { id: 3, name: "Nagad", number: "0123456789", color: "text-orange-500" },
    { id: 4, name: "Bank", number: "1234567890", color: "text-gray-700" },
  ];

  return (
    <section className="bg-white shadow rounded-xl p-10">
      <div className=" border border-gray-300 rounded-xl flex items-center">
        {/* Header */}
        <h2 className="text-lg font-semibold px-20 ">Payments</h2>

        {/* Payment List */}
        <div className=" w-full">
          {payments.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-8 border-b last:border-b-0 py-3 px-7 border-l border-gray-300"
            >
              <div className="flex items-center gap-3">
                {/* Icon Placeholder */}
                <div
                  className={`w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 ${item.color}`}
                >
                  💳
                </div>
                <span className="font-medium">{item.name}</span>
              </div>
              <span className="text-gray-600">{item.number}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PaymentBox