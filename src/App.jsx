import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PageNotFound from "./pages/PageNotFound";
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  return(
    <>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register />}/>
            <Route path="*" element={<PageNotFound />}/>
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App;