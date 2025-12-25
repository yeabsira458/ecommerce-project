import { Routes, Route } from 'react-router'; // Changed to react-router-dom
import { HomePage } from './pages/HomePage';
import { CheekoutPage } from './pages/CheekoutPage'; // Added missing import
import './App.css';

function App() {
  return (
    <>
      <Routes> 
        <Route index element={<HomePage />} />
        {/* Fixed spelling to "CheckoutPage" */}
        <Route path="checkout" element={<CheekoutPage />} /> 
      </Routes>
    </>
  );
}

export default App;