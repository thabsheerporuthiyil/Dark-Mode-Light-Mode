
import { useState } from 'react'
import './App.css'

function App() {
  const [isDark,setIsDark]=useState(false);
  const changeBg=()=>{
    setIsDark(!isDark);
  }
  return (
    <div style={{
      backgroundColor:isDark?"black":"white",
      color:isDark?"white":"black",
      height:"100vh",
      width:"100vw",
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      justifyContent:"center"
    }}>
      <h1>{isDark?"Dark Mode":"Light Mode"}</h1>
      <button onClick={changeBg} style={{
        backgroundColor:isDark?"white":"black",
        color:isDark?"black":"white",
      }}>Change Theme</button>
    </div>
  )
}

export default App
