import axios from 'axios' ;
import { useEffect,useState } from 'react';
import{Header} from '../components/Header';
import {ProductGrid} from './ProductGrid';

import './HomePage.css';
export function HomePage({cart}) {
  const [ Products ,setProducts]=useState([]);
  
  useEffect(()=>{
     axios.get ('/api/products').then((response)=>{
      setProducts(response.data); 
            });
         
  },[]);
  
     
  return ( 
    < >
    <title>ECOMMERCE PROJECT</title>
    <Header cart={cart}/>

    <div className="home-page">
     <ProductGrid Products={Products}/>
    </div>
    </>
  )
}
