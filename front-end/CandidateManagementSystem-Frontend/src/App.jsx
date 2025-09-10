import './App.css'
import CandidateComponent from './components/CandidateComponent'
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import ListCandidateComponent from './components/ListCandidateComponent'
import { BrowserRouter ,Routes,Route} from 'react-router-dom'
function App() {

  return (
    <>
    <BrowserRouter>
    <HeaderComponent></HeaderComponent>
    <Routes>

      {/* // http://localhost:3000  */}
    <Route path='/' element={ <ListCandidateComponent />}></Route>
    
       {/* // http://localhost:3000/candidates  */}
    <Route path='/candidates' element={ <ListCandidateComponent />} ></Route>

          {/* // http://localhost:3000/add-candidate */}
    <Route path='/add-candidate' element={ <CandidateComponent />} ></Route>
    
      {/* // http://localhost:3000/add-candidate/1 */}
    <Route path='/edit-candidate/:id' element={<CandidateComponent />}> </Route>
    </Routes>
    <FooterComponent></FooterComponent>
    </BrowserRouter>
    </>   
  )
}

export default App
