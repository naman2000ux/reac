
import React, { useState }from 'react'


    const App = () => {


  const [myName, setMyName] = useState("Naman");

  const changeName = () => {

    let val = myName;

    if (val==="Naman"){
      setMyName("Nitin Sharma")
    }else{
      setMyName("Naman");
    }
    
  }

  console.log(myName);
  return (
    <div>
      <h1>{ myName }</h1>
      <button className="btn" onClick={changeName}>Click me</button>
      
    </div>
  )
}

export default App;

