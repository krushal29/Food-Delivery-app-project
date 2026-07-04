// import html2pdf from "html2pdf.js";
// import { useEffect } from "react";

import axios from "axios";
import { useEffect, useState } from "react";
import { backendurl } from "../../root";
import Cookies from "js-cookie";

// const Invoice = () => {
//   const handlePrint = () => {
//     const element = document.querySelector("#invoice1");
//     html2pdf(element, {
//       margin: 20,
//     });
//   };

//   return (
//     <div
//       className="bg-gray-100 min-h-screen flex items-center justify-center"
//       style={{ padding: "2rem" }}
//     >
//       <div
//         className="w-full max-w-3xl bg-white p-8 rounded-lg shadow-md"
//         id="invoice1"
//       >
//         <h1 className="text-right text-2xl font-bold mb-6">INVOICE</h1>

//         <div className="mb-6 text-sm">
//           <strong className="block">The Ajay Burger</strong>
//           Bakrol Gate <br />
//           388120, Anand, India
//         </div>

//         <div className="mb-6 text-sm">
//           <strong className="block">Vaidik Kikani</strong>
//           Near Bakrol Gate <br />
//           388120, Anand, India
//         </div>

//         <div className="mb-6 text-sm space-y-1">
//           <p>
//             <strong>Invoice Number:</strong> 5001
//           </p>
//           <p>
//             <strong>Date:</strong> 2024-12-14
//           </p>
//           <p>
//             <strong>Due Date:</strong> 11/15/2024
//           </p>
//         </div>

//         <table className="w-full text-left border border-gray-300 border-collapse rounded-lg overflow-hidden">
//           <thead className="bg-green-200 text-green-900">
//             <tr>
//               <th className="p-3 border border-gray-300 font-semibold">
//                 Products
//               </th>
//               <th className="p-3 border border-gray-300 font-semibold text-center">
//                 Quantity
//               </th>
//               <th className="p-3 border border-gray-300 font-semibold text-right">
//                 Price
//               </th>
//               <th className="p-3 border border-gray-300 font-semibold text-right">
//                 Total
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {[
//               ["Classic Cheeseburger", 1, 40],
//               ["BBQ Bacon Burger", 1, 50],
//               ["Classic Veggie Burger", 1, 50],
//               ["Mushroom Swiss Burger", 1, 40],
//               ["Platform Fee", 1, 6],
//               ["Delivery Charge", 1, 50],
//             ].map(([name, qty, price], i) => (
//               <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
//                 <td className="p-3 border border-gray-300">{name}</td>
//                 <td className="p-3 border border-gray-300 text-center">
//                   {qty}
//                 </td>
//                 <td className="p-3 border border-gray-300 text-right">
//                   ₹{price.toFixed(2)}
//                 </td>
//                 <td className="p-3 border border-gray-300 text-right">
//                   ₹{(qty * price).toFixed(2)}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//           <tfoot>
//             <tr className="bg-green-600 text-white font-bold">
//               <td
//                 colSpan="3"
//                 className="p-3 text-right border border-green-600"
//               >
//                 Total
//               </td>
//               <td className="p-3 text-right border border-green-600">
//                 ₹236.00
//               </td>
//             </tr>
//           </tfoot>
//         </table>

//         <button
//           onClick={handlePrint}
//           className="mt-6 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//         >
//           Print Invoice
//         </button>
//       </div>
//     </div>
//   );
// };

// export {Invoice,handlePrint};

const Invoice = ({ orderId,OID }) => {
  const token = Cookies.get("Token");
  const [OrderDetailsData, setOrderDetails] = useState([]);
  useEffect(() => {
    const OrderData = async () => {
      try {
        const FetchData = await axios.get(
          `${backendurl}/order/getPDFOrder/${orderId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const result = FetchData.data;
        if (result.data) {
          setOrderDetails(result.message);
        }
      } catch (e) {
        console.log(e);
      }
    };
    OrderData();
  }, [orderId]);
  console.log(OrderDetailsData);
  return (
    <div style={{ display: "none" }}>
      <div id="invoice1" className="p-8">
        <h1 className="text-right text-2xl font-bold mb-6">INVOICE</h1>
        <div className="mb-6 text-sm">
          <strong className="block">FoodSpot</strong>
          Bakrol Gate <br />
          388120, Anand, India
        </div>

        <div className="mb-6 text-sm">
          <strong className="block">{`${OrderDetailsData.firstName} ${OrderDetailsData.LastName}`}</strong>
          {`${OrderDetailsData?.address?.Street}`} <br />
          {`${OrderDetailsData?.address?.ZipCode}, ${OrderDetailsData?.address?.City},`}
          <br />
          {`${OrderDetailsData?.address?.Country}`}
        </div>
        <div className="mb-6 text-sm space-y-1">
          <p>
            <strong>Invoice Number:</strong> {OID}
          </p>
          <p>
            <strong>Date:</strong> {`${OrderDetailsData.updatedAt}`}
          </p>
          <p>
            <strong>Due Date:</strong> {`${OrderDetailsData.createdAt}`}
          </p>
        </div>

        <table className="w-full text-left border border-gray-300 border-collapse">
          <thead>
            <tr>
              <th className="p-3 border">Product</th>
              <th className="p-3 border">Qty</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Total</th>
            </tr>
          </thead>
          <tbody>
            {OrderDetailsData.Product_id?.map((val, i) => (
              <tr key={i}>
                <td className="p-3 border">{val.Name}</td>
                <td className="p-3 border">{val.Quantity}</td>
                <td className="p-3 border">₹{val.ProductPrice}</td>
                <td className="p-3 border">
                  ₹{val.Quantity * val.ProductPrice}
                </td>
              </tr>
            ))}

            {/* <tr>
                <td className="p-3 border">Platform Fee</td>
                <td className="p-3 border">1</td>
                <td className="p-3 border">₹10</td>
                <td className="p-3 border">₹10</td>
            </tr> */}
            <tr>
                <td className="p-3 border">Delivery Charge</td>
                <td className="p-3 border">1</td>
                <td className="p-3 border">₹12</td>
                <td className="p-3 border">₹12</td>
            </tr>
            <tr>
                <td className="p-3 border"></td>
                <td className="p-3 border"></td>
                <td className="p-3 border"></td>
                <td className="p-3 border">₹{OrderDetailsData.Price}</td>
            </tr>


          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Invoice;
