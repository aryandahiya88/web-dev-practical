import React from "react";
import Child from "./Child";
function Parent(){
    const name= "Aryan";
    const age= 18;

    return(
        <div>
            <h2>parent jsx</h2>
            <Child name={name} age={age}/>
        </div>
    );
}

export default Parent;