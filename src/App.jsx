import './App.css';

import { Routes, Route } from 'react-router-dom'
import Sidebar from './component/sidebar'
import AddStudents from './page/addStudents'
import AllStudents from './page/allStudents'
import Dushanba from './page/dushanba'
import Seshanba from './page/seshanba'
import Chorshanba from './page/chorshanba'
import Payshanba from './page/payshanba'
import Juma from './page/juma'
import Shanba from './page/shanba'


function App() {

  return (
    <>
      <div className="container">
        <Sidebar />
        <main>
          <Routes>
            <Route path='/addStudents' element={<AddStudents />}/>
            <Route path='/' element={<AllStudents />}/>
            <Route path='/dushanba' element={<Dushanba />}/>
            <Route path='/seshanba' element={<Seshanba />}/>
            <Route path='/chorshanba' element={<Chorshanba />}/>
            <Route path='/payshanba' element={<Payshanba />}/>
            <Route path='/juma' element={<Juma />}/>
            <Route path='/shanba' element={<Shanba />}/>
          </Routes>
        </main>
      </div>
    </>
  )
}

export default App
