
import {useState} from "react"
import Card from "./components/Card.jsx"
function App() {
let [value ,setValue]=useState(15);
const addValue =()=>
{
  console.log("add value", value);
  setValue(value+1);

  
}
const removeValue=()=>{
  console.log('clicked', value);
  setValue(value-1);
}

  return (
    <>
    <h1 className="bg-amber-400">Prajwal Agrawal</h1>
    <h2>learning React {value}</h2>
    <button onClick={addValue}>add value </button>
    <button onClick={removeValue}>remove the value </button>
<Card username="prajwal agrawal"/>
    
    </>
  )
}

export default App
