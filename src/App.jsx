import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Bdbatsman from './bdbatsman'


function App() {
  function HandleClick(){
    alert("i am clicked");
  }
  const Handleadd10 =(num)=>{
    const newnumber=num+10
    alert(newnumber)
  }
  return (
    <>
      
      <h1>Vite + React</h1>
      <button onClick={HandleClick}>Click me</button>
      <button onClick={function Handleclick2(){
        alert("i am again clicked")
      }}>Click me2</button>
      <button onClick={()=>{Handleadd10(75)}}>Click me3</button>
      <h2>saklain</h2>
      <Counter></Counter>
      <Bdbatsman></Bdbatsman>

      
      
    </>
  )
}

export default App
