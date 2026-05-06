import { useState } from 'react';
import Navbar from './components/Navbar'
import './App.css'
import TextForm from './components/TextForm'

function App() {
  const [mode, setMode] = useState(false);
  function modeToggle(){  //let mode=true ==> dark
    setMode(mode?false:true);
    document.body.style.backgroundColor=mode?"":"rgb(4, 39, 67)";
  }



  return (
    <>
    <Navbar title="TextTool" mode={mode} toggleMode={modeToggle}  />
    <div className='container '>
    <TextForm heading="Enter Text to analyze" mode={mode} />
    </div>
    </>
  )
}

export default App
