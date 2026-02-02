import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import Home from './Fe/home';
import Login from './Fe/login';
import Fom from './form/fome1';
import Login_err from './register/formlogin';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <div> 
              <BrowserRouter>
                <App>
                  <Routes>
                    <Route index path='/' element={<Home/>}/>
                    <Route  path='/login' element={<Login/>}/>
                    <Route path='/bai1' element={<Fom/>}/>
                    <Route path='/bai2' element={<Login_err/>}/>
                  </Routes>
                </App>
               </BrowserRouter>


    
  </div>

    
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
