// import logo from './logo.svg';
import './App.css';
import Calculator from './components/Claculator';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {
  return (
  <>
  <Router>
    <Routes>
    
    <Route path='/' element={<Calculator/>}/>
    
  </Routes>
  </Router>
  
  </>  
    
    
 );

 
}

export default App;
