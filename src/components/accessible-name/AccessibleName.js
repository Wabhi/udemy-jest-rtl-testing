import React from "react";

const AcceessibleName = ()=>{
    return(
        <div>
            <button>SUBMIT</button>
            <button>CANCEL</button>
            <label htmlFor="email">Email</label>
            <input id="email"/>
            <label htmlFor="search">Search</label>
            <input id="search"/>
            <button aria-label="sign in">
                <svg/>
            </button>
            <button aria-label="sign out">
                <svg/>
            </button>
        </div>
    )
}

export default AcceessibleName;