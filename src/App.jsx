  
// import './App.css'
import Header from './Header.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import { Routes, Route } from "react-router-dom"
import Pengenalan from './Pengenalan.jsx'
import Footer from './Footer.jsx'
import Register from './Register.jsx' 
import Login from './Login.jsx'
import Merepek from './Merepek.jsx'
import "leaflet/dist/leaflet.css";
import SoalanLazim from './SoalanLazim.jsx'


function App() {
    

  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <Header /> 
         
        <main className="flex-fill">
          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/about' element={<About/>} />
            <Route path='/pengenalan' element={<Pengenalan/>} />
            <Route path='/reg' element={<Register/>} />
            {/* <Route path='/daftarlasial' element={<Daftarlasial/>} /> */}
            <Route path='/login' element={<Login/>} />
            <Route path='/merepek' element={<Merepek/>} />
            <Route path='/faq' element={<SoalanLazim/>} />

          </Routes>
        </main>
          
        <Footer />
      </div>








        {/* <Header/> 
        <Routes>
           
          <Route path='/' element={<Home/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/pengenalan' element={<Pengenalan/>} />
        </Routes>
        <Footer/> */}
        
    </>
  )
}

export default App
