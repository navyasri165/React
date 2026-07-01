import {useEffect} from "react";
function Data(){
      useEffect(
        ()=>{
              console.log("Good Morning");
        },[]
      );
      return(
        <h1> GoodMorning</h1>
      );
}
export default Data;