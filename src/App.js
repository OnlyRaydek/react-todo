import { useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import { NewContact } from './components/NewContact';
import { Contacts } from './components/Contacts';
import { Products } from './components/Products';
import { Layout } from './components/Layout';

import './App.css';

function App() {
  //* Second variant for homepage redirection
  // let navigate = useNavigate();

  // useEffect(() => {
  //   const initPath = window.location.pathname;
    
  //   if (initPath === "/") {
  //     navigate('/home');
  //   }
  // }, []);
  // --------------------------
  
  return (
    <div className="App">
      <Routes>
        <Route element={<Layout />}>
          <Route path='home' element={<NewContact />}/>
          <Route path='contacts' element={<Contacts />}/>
          {/* <Route path='products' element={<Products />}/> */}
        </Route>
        <Route path="/" element={<Navigate to="/home" />} />
      </Routes>
    </div>
  )
};

export default App;
