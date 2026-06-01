import {useState} from "react";
function App(){
  const[name,setName]=useState("");
  const[password,setPassword]=useState("");
  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Name: " + name + "\nPassword: " + password);
  }
  return(
    <div>
      <h2>Simple React Form</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter Name" value={name}  onChange={((e)=>setName(e.target.value))}/>

        <input type="text" placeholder="Enter Password" value={password}  onChange={((e)=>setPassword(e.target.value))}/>
        <button type="submit" style={{color:"red"}}>Submit</button>
      </form>
    </div>
  )
}

export default App;


