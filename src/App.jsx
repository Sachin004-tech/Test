import './App.css'
import {  Routes, Route, } from 'react-router-dom';
import HomePage from './landing_page/home/HomePage'
import SignUp from './landing_page/signup/SignUp';
import AboutPage from './landing_page/about/AboutPage';
import ProductPage from './landing_page/products/ProductPage';
import PricingPage from './landing_page/pricing/PricingPage';
import SupportPage from './landing_page/support/SupportPage';
import NotFound from '../src/components/NotFound';



function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<HomePage/>} ></Route>
      <Route path='/signup' element={<SignUp/>} ></Route>
      <Route path='/about' element={<AboutPage/>} ></Route>
      <Route path='/product' element={<ProductPage/>} ></Route>
      <Route path='/pricing' element={<PricingPage/>} ></Route>
      <Route path='/support' element={<SupportPage/>} ></Route>
      <Route path='*' element={<NotFound/>} ></Route>
     </Routes>
    </>
  )
}

export default App
