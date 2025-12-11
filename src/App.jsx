import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './layout/Navbar.jsx';
import Home from './pages/Home.jsx';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import AddUser from './users/AddUser.jsx';
import EditUser from './users/EditUser.jsx';

function App() {
  return (
      <div className='App'>
       <Router>
        <Navbar/>

        <Routes>
          <Route exact path='/' element={<Home/>}/>
          <Route exact path='/adduser' element={<AddUser/>}/>
          <Route exact path='/edituser/:id' element={<EditUser/>}/>
        </Routes>
       </Router>
       
      </div>

  )
}

export default App
