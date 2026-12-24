import {useState} from 'react';

const StateVsProps = (props) => {

    const[stateVariable] = useState("Hello from State Variable !");

    return(
        <div>
            <h1>Hello from a state variable ! {stateVariable}</h1>
            <h1>Heelo from props ! {props.message}</h1>
        </div>
    );
}

export default StateVsProps;