import { useState, useCallback, useEffect ,useRef} from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [character, setCharacter] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (character) str += "~!@#$%^&*-+?><";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, character]);
  const copyPasswordToBoard=useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,15);
window.navigator.clipboard.writeText(password);
  },[password])

useEffect(()=>{
passwordGenerator();
},[length , numberAllowed,character,passwordGenerator])
  
const passwordRef= useRef(null);
  return (
    
<div className="w-full max-w-md mx-auto shadow-md rounded-lg my-8 px-4   text-orange-500 bg-gray-700">
  <h1 className="px-30 text-white">Password Generator</h1>
  <div className="flex shadow rounded-lg overflow-hidden mb-4 ">
    <input type="text" value={password} className="outline-none w-full py-1 px-3" placeholder="password" readOnly  ref={passwordRef}/>
    <button  onCLick={copyPasswordToBoard}className="outline-none  bg-blue-700 text-white px-3 py-0.5  shrink-0">Copy</button>
  </div>
  <div className=" flex text-sm gap-x-2">
    <div className="flex items-center gap-x-1">
      <input type="range" name='' min={6} max={100} value={length} className="cursor-pointer "  onChange={(e)=>{setLength(e.target.value)}}/>
      <label>Length :{length}</label>
    </div>
    <div className="flex items-center gap-x-1">
      <input type="checkbox" defaultChecked={numberAllowed} id="numberInput" onChange={()=>{{setNumberAllowed((prev)=> !prev)};

      }}/>
      <label htmlFor="numberInput">Numbers</label>
    </div>
    <div className="flex items-center gap-x-1">
      <input type="checkbox" defaultChecked={character} id="charInput" onChange={()=>{{setCharacter((prev)=> !prev)};

      }}/>
      <label htmlFor="charInput">Character </label>
    </div>
  </div>
</div>

 
        
  );
}

export default App;
