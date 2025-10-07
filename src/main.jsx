import {BrowserRouter, Routes, Route} from "react-router-dom"
import HomePage from "./pages/HomePage"
import PropertyDetail from "./pages/PropertyDetail"
import ReactDOM from 'react-dom/client';
import './main.css'

const root = ReactDOM.createRoot(document.getElementById('root'));


root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/property/:id" element={<PropertyDetail/>}/>
    </Routes>
  </BrowserRouter>
)
