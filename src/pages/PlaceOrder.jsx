import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";

const PlaceOrder = () => {
  const [method, setMethod] = useState('cod');

  const {navigate} = useContext(ShopContext)
  const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);

  return (
    <div className="flex flex-col sm:flex-row justify-between gap-10 pt-10">

      {/* LEFT SIDE DELIVERY FORM */}
<div className="flex flex-col gap-4 w-full sm:max-w-lg">
        <Title text1={'DELIVERY'} text2={'INFORMATION'} />

        <div className="flex gap-3">
          <input className="border p-2 w-full" placeholder="First name" />
          <input className="border p-2 w-full" placeholder="Last name" />
        </div>

        <input className="border p-2 w-full" placeholder="Email address" />
        <input className="border p-2 w-full" placeholder="Street" />

        <div className="flex gap-3">
          <input className="border p-2 w-full" placeholder="City" />
          <input className="border p-2 w-full" placeholder="State" />
        </div>

        <div className="flex gap-3">
          <input className="border p-2 w-full" placeholder="Zipcode" />
          <input className="border p-2 w-full" placeholder="Country" />
        </div>

        <input className="border p-2 w-full" placeholder="Phone" />
      </div>

      {/* RIGHT SIDE CART TOTAL */}
    <div className="w-full sm:w-96">
        <Title text1={'CART'} text2={'TOTAL'} />

        <div className="flex justify-between border-b pb-2">
          <p>Subtotal</p>
          <p>{currency}{getCartAmount()}</p>
        </div>

        <div className="flex justify-between border-b py-2">
          <p>Shipping Fee</p>
          <p>{currency}{delivery_fee}</p>
        </div>

        <div className="flex justify-between py-2 font-bold">
          <p>Total</p>
          <p>{currency}{getCartAmount() + delivery_fee}</p>
        </div>

        {/* PAYMENT METHOD */}
        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />

          <div className='flex gap-3 flex-col lg:flex-row'>

            {/* Stripe */}
            <div onClick={() => setMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
            </div>

            {/* Razorpay */}
            <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
            </div>

            {/* Cash on Delivery */}
            <div onClick={() => setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>

          </div>
        </div>

        {/* PLACE ORDER BUTTON */}
        <button onClick={() =>navigate('/orders')} className="bg-black text-white px-8 py-3 mt-6 w-full">
          PLACE ORDER
        </button>

      </div>
    </div>
  );
};

export default PlaceOrder;