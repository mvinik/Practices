import React from 'react';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import Counter from './Counter';
import ToDo from './TODO';
import ColorPicker from './ColourPicker';
import WeatherApp from './Weather';
import Login from './Login';
import Register from './Register';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import ProductDetailsPage from './ProductDetailsPage';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/productDetails/:id' element={<ProductDetailsPage/>} />
      </Routes>
      </BrowserRouter>
  );
}

export default App;
