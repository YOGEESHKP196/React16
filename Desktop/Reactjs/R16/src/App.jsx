//Api Calling Axios useEffect
import { useState } from 'react';
import './App.css';
function App(){
  const [data, setData] = useState([]);
  const handleLoadData = async () =>{
    const response  = await axios.get("https://dummyjson.com/products")
    console.log(response.data.products);
    setData([...response.data.products]);
}
  return(
    <>
    <button onClick={handleLoadData}>Load</button>
    <div className="cardsBox">
    {
      data.map((element,index) => (
          <div className="card" key={index}>
        <div className="cardImg">
          <img src={element.thumbnail} alt="cardImage" />
           </div>
        <div className="cardDesc">
          <h4>{element.title}</h4>
          <p><b>Rs{element.price}</b></p>
        </div>
      </div>
      ))
}
    </div>
    </>
  );
}
export default App;
