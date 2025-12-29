import { formatMoney } from '../../utils/money';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Ordersummary } from './Ordersummary';
import "./checkout-header.css";
import "./checkoutpage.css";
import {PaymentSummary} from './PaymentSummary'
export function CheekoutPage({ cart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fechCheekoutData= async ()=>{
       let response= await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
       setDeliveryOptions(response.data);

    };
   const paymentsummary= async ()=>{
     let response= await axios.get('/api/payment-summary')
      setPaymentSummary(response.data)
      .catch((err) => console.error("Error fetching payment summary:", err));
   }
    
    fechCheekoutData();
    paymentsummary();
  }, []);

  return (
    <>
      {/* 1. Header Section (Matches .checkout-header CSS) */}
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" alt="logo" />
              <img className="mobile-logo" src="images/mobile-logo.png" alt="mobile-logo" />
            </a>
          </div>
          <div className="checkout-header-middle-section">
            Checkout (<a className="return-to-home-link" href="/">3 items</a>)
          </div>
          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" alt="lock" />
          </div>
        </div>
      </div>

      {/* 2. Page Container (Matches .checkout-page CSS) */}
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        {/* 3. Grid Container (Matches .checkout-grid CSS) */}
        <div className="checkout-grid">
          
          {/* THE COMPONENT YOU IMPORTED: Now inside the grid wrapper */}
          <Ordersummary cart={cart} deliveryOptions={deliveryOptions} />

          {/* Payment Summary: The second column of the grid */}
          <PaymentSummary paymentSummary={paymentSummary} />
        </div>
      </div>
    </>
  );
}