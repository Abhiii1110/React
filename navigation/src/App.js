// import logo from './logo.svg';
import './App.css';
import { Route, Routes, useNavigate } from 'react-router-dom'
function Home(){
  return(
    <>
      <h1>Home Page</h1>
      <p>assdfasgfgdag</p>
    </>
  )
}

function About(){
  return(
    <>
      <h1>About Page</h1>
      <p>erdagfdgkbsgajhbsdj</p>
    </>
  )
}

function App() {
  const navigate = useNavigate()

  function homePage(){
    navigate('/home');
  }

  function aboutUs(){
    navigate('/about');
  }

  return (
    <div className="App">
      <h1>From App.js</h1>

      <button onClick={homePage} >Home</button>
      <button onClick={aboutUs}>About Us</button>
    
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
        </Routes>
      
    </div>
  );
}

export default App;
