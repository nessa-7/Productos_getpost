import { BrowserRouter, Routes, Route} from "react-router-dom";
import './App.css'
import ProductosGet from './ProductosGet'
import Nav from "./Nav";
import CrearProducto from "./CrearProducto";


function App() {
  return (
      <div>
        <BrowserRouter>
          <Nav></Nav>
          <Routes>
            <Route path="/" element={<ProductosGet></ProductosGet>}></Route>
            <Route path="/crearproducto" element={<CrearProducto></CrearProducto>}></Route>
          </Routes>
        </BrowserRouter>
      </div>
      
  )
}

export default App
