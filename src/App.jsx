import { useState } from "react";

function App(){
  const[colourMode,setColourMode]=useState(false);

  let colourChange = () =>{
    setColourMode(!colourMode)
  };
  return(
    <div style={{
        backgroundColor: colourMode ? "#222" : "#fff",
        color: colourMode ? "#fff" : "#000",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
      }}>
      <button onClick={colourChange} style={{
          padding: "10px 20px",
          fontSize: "18px",
        }}>Click Here</button>
    </div>
  )
}
export default App;