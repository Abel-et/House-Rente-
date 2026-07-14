import{Routes, Route} from 'react-router-dom'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import VerifyIdentity from "./pages/VerifyIdentity/VerifyIdentity";

function App() {
 
  return (
    
    <Routes>
     
     <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
       <Route path="/verify" element={<VerifyIdentity/>}/>
    </Routes>
   
  )
}

export default App
