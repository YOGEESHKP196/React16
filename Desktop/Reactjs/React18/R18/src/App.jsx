// useReducer and useMemo

import { useMemo, useReducer, useState } from "react";

function handleCount(state, action){
  switch(action){
    case "add":
      return state+1;
    case "Minu":
      return state-1;
    case "Reset":
      return 0;
  }

}
const App =()=>{
  const [count, setCount] = useReducer(handleCount, 0);

  const SquireofCount = useMemo(()=>squareofNum(count),[count])

  function squareofNum(num){
      return num*num
  }

//  const handleAdd = ()=> {
//    setCount(count+1);
//  }

//  const handleMinus = () =>{
//    setCount(count-1);
//  }

//  const handleReset = () =>{
//    setCount(0);
//  }
  return(
    <>
    <h1>{count}</h1>
    <button onClick={()=>setCount("add")}>Add</button>
    <button onClick={()=>setCount("Minu")}>Minus</button>
    <button onClick={()=>setCount("Reset")}>Reset</button>

    <h1>Squire count</h1>
    <h3>{SquireofCount}</h3>
    </>
  );
}
export default App;