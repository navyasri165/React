import {useRef} from "react";
function Refer(){
   const inputRef=useRef();
   const uber= ()=>{
     inputRef.current.focus();
   };
   return(
    <div><label> Name:</label>
        <input ref={ inputRef} type="text"/>
        <button onClick={uber}>Enter</button>
    
    </div>

   );
}
export default Refer;