import axios from 'axios' ;
import { useEffect,useState } from 'react';
import{Header} from '../components/Header';
import {ProductGrid} from './ProductGrid';

import './HomePage.css';
export function HomePage({cart}) {
  const [ Products ,setProducts]=useState([]);
  
  useEffect(  ()=>{
    const getHomeData = async () =>{
         const response=  await axios.get ('/api/products')
      setProducts(response.data); 
    }
   
      getHomeData();   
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
