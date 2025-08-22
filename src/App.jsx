import { Routes, Route } from "react-router-dom"
import Login from './pages/Login'
import UserList from "./pages/UserList"
import UserDetails from './pages/UserDetails'
import ProductList from './pages/ProductList'
import ProductDetails from './pages/ProductDetails'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/UserList" element={<UserList/>}/>
      <Route path="/UserDetails/:id" element={<UserDetails/>}/>
      <Route path="/ProductList" element={<ProductList/>}/>
      <Route path="/ProductDetails/:id" element={<ProductDetails/>}/>
    </Routes>
  )
}

export default App
