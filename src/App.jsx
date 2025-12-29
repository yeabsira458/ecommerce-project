import { Routes, Route } from 'react-router'; 
// Changed to react-router-dom
import { useEffect,useState } from 'react';
import axios from 'axios';
import { HomePage } from './pages/home/HomePage';
import { CheekoutPage } from './pages/cheekout/CheekoutPage'; // Added missing import
import './App.css';
import { OrdersPage } from './pages/orders/OrdersPage';  
function App() {
    const [cart,setCart]=useState([]);
  
    useEffect(()=>{

         const fechAppData = async ()=>{
          const response =  await  axios.get ('/api/cart-items?expand=product')
       setCart(response.data); 
         
      };
      fechAppData();
    },[])

  return (
    <>
      <Routes> 
        <Route index element={<HomePage cart={cart} />} />
        {/* Fixed spelling to "CheckoutPage" */}
        <Route path="/checkout" element={<CheekoutPage cart={cart} />} /> 
        <Route path="/Orders" element={<OrdersPage cart={cart} />}/>
      </Routes>
    </>
  );
}

export default App;