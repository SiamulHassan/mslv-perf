import React from 'react'

type Props = {
  setview: any;
  viewData: any
}

const ViewItems = ({ setview, viewData }: Props) => {
  return (
    <section onClick={() => setview(false)} className='top-0 left-0 w-full h-full p-4 lg:p-10 inset-0 bg-insetBgColor z-[60] fixed'>
      <div className='lg:w-[800px] m-auto bg-box p-5'>
        <h2 className='text-2xl font-medium border-b-2 border-gray-300 '>Infos</h2>
        <p>Address : {viewData?.address?.address}</p>
        <p>Name : {viewData?.address?.name}</p>
        <p>Email : {viewData?.address?.email}</p>
        <p>Phone : {viewData?.address?.phone}</p>
        <p>Thana : {viewData?.address?.thana}</p>
        <p>District : {viewData?.address?.district || "N/A"}</p>

        <table className="w-full border-collapse border border-gray-300 rounded-lg  mt-5">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-commonBorderColor px-4 py-2 text-left">Product</th>
              <th className="border border-commonBorderColor px-4 py-2 text-center">Quantity</th>
              <th className="border border-commonBorderColor px-4 py-2 text-right">Price (৳)</th>
            </tr>
          </thead>
          <tbody>
            {viewData?.items?.map((item: any) => (
              <tr key={item?.id} className="hover:bg-gray-50">
                <td className="border border-commonBorderColor px-4 py-2">{item?.name}</td>
                <td className="border border-commonBorderColor px-4 py-2 text-center">{item?.qty}</td>
                <td className="border border-commonBorderColor px-4 py-2 text-right">
                  ৳{item?.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ViewItems