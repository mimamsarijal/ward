
import { Routes,Route } from 'react-router-dom'
import HomePage from './pages/homepage'
import AboutPage from './pages/About'
import Contact from './pages/Contact'
import {Link}from "react-router-dom"
import {NavLink}from "react-router-dom"
import Navbar from './components/nava'
import { SimpleForm } from './examples/ch02-one-handler'
import { PhoneField } from './examples/ch01-controlled-component'
import { PatientForm } from './examples/ch03-multi-field-form'
import { NewsletterForm } from './examples/ch04-reusable-handler'

function App() {

return (<>

  <Routes>
    <Route path="/"element={<HomePage/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="/contact/" element={<Contact/>} />
    <Route path="/contact/:id" element={<Contact/>} />
  
  </Routes>
  <Navbar/>
  <PhoneField/>
  <SimpleForm/>
  <PatientForm/>
  <NewsletterForm/>


    {/* <Link to="/issue">View Issue</Link>
    <Link to="/about">About</Link>
    <Link to={`/issue/${isSecureContext.id}`}>View this issue</Link> */}

  
    
     
    </>)
  
}
export default App

