import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


//let counter=10;



function App() {
  let [counter,setCounter]=useState(15);

  const addCount = () =>{
    console.log("Value added",counter);
    counter+=1;
    setCounter(counter);
  }
  const removeCount = () =>{
    setCounter(counter-=1);
    if(counter<=0){
      setCounter(counter=0);
    }
    console.log("value removed",counter);
  }

  return (
    <>
      <h1>Hello world</h1>
      <h2>Counter:{counter}</h2>

      <button onClick={addCount}>
        Add Count
      </button>
      <br/>
      <br/>
      <button onClick={removeCount}>
        Remove Count
      </button>
    </>
  )
}

export default App
