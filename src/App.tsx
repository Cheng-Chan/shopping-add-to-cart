import { Routes, Route } from "react-router"

import Header from "./components/Header"
import Home from "./pages/Home"
import Cart from "./pages/Cart"

function App() {
  

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
    </>
  )
}

export default App
