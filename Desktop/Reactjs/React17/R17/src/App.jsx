// useReducer and useMemo

import { useState } from "react";

const App =()=>{
  const [count, setCount] = useState(0);

  const handleAdd = ()=> {
    setCount(count+1);
  }

  const handleMinus = () =>{
    setCount(count-1);
  }

  const handleReset = () =>{
    setCount(0);
  }
  return(
    <>
    <h1>{count}</h1>
    <button onClick={handleAdd}>Add</button>
    <button onClick={handleMinus}>Minus</button>
    <button onClick={handleReset}>Reset</button>
    </>
  );
}
export default App;