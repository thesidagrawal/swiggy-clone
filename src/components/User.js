import { useState } from "react";

const User = (props) => {

    const [count] = useState(0);
    const [countTwo] = useState(1);
    return(
        <div className="user-card">
            <h2>Name: {props.name}</h2>
            <h3>Location: {props.city}</h3>
            <h4>Contact:  {props.thandle}</h4>
            <h5>Count : {count}</h5>
            <h5>Count Two : {countTwo}</h5>
        </div>
    )
}

export default User;