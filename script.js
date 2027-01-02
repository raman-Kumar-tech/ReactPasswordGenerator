import React, { useState,useEffect, useCallback } from "react"
import ReactDOM from "react-dom/client"

function App(){
   let[password,setPassword] = useState("");
   const[length,setlength] = useState(3);
    const[numberstate, setnumberstate] = useState(false);
    const[characterstate, setcharacterstate] = useState(false);

  let passgenerator =   useCallback(()=>{
          let string = "";
        string+="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if(numberstate){
            string+="0123456789";
        }
        if(characterstate){
            string+="!@~#$%^&*(){}[]<>.,/=-_";
        }
       password ="";
       
        for(let i=0; i<length; i++){
         let index =    Math.floor(Math.random()*string.length);
         password+=string[index];
        }
// agr password ko ui me show krana hain toh setter function ko call karni pdegi
setPassword(password);
    },[length,numberstate,characterstate]);

// useEffect ka callback function sbse last me execute hota hain 
// useeffect ka callback function tab chlega jab actually me koi change hua hain 
    useEffect(()=>{
        passgenerator();
    },[passgenerator])

    return(
        <div className="container">
        <h1>{password}</h1>

        <input type="range" min={3} max={20} value={length} onChange={(event)=>setlength(event.target.value)}/>
        {/* length agr ui me display krani h toh setter function ko call kana pdega  */}
        <label> Length({length})  </label>

        <input type="checkbox" defaultChecked={numberstate} onChange={()=>setnumberstate(!numberstate)}/>
        <label> Number  </label>

        <input type="checkbox" defaultChecked={characterstate} onChange={()=>setcharacterstate(!characterstate)}/>
        <label> Character</label>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);