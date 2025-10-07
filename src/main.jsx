import {BrowserRouter, Routes, Route} from "react-router-dom"
import HomePage from "./pages/HomePage"
import PropertyDetail from "./pages/Property/PropertyDetail"
import ReactDOM from 'react-dom/client';
import './main.css'
import CreateProperty from "./pages/Property/CreateProperty";
import EditProperty from "./pages/Property/EditProperty";

const root = ReactDOM.createRoot(document.getElementById('root'));


root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/property/:id" element={<PropertyDetail/>}/>
      <Route path="/property/new" element={<CreateProperty/>}/>
      <Route path="/property/:id/edit" element={<EditProperty/>}/>
    </Routes>
  </BrowserRouter>
)
