import UserClass from "./UserClass";
import { Component } from "react";

// const About = () => {
//     return(
//         <div className="about">
//             <h1>About us</h1>
//             <h2>Welcome to the Namaste Food app !</h2>
//             {/* <User name='Siddharthh Goyaal' city='Raipur' thandle='@sidchiku9'/> */}
//             <UserClass name='Siddharthh Goyaal' city='Raipur' thandle='@sidchiku9'/>
//             {/* <UserClassAgain name='Siddharthh Goyaal' city='Raipur' thandle='@sidchiku9'/> */}
//         </div>
//     )
// }

class About extends Component{
    constructor(props){
        super(props);

        console.log("Parent constructor (from ABOUT)");
    }

    componentDidMount(){
        console.log("Parent component did mount");
    }

    render(){
        console.log("Parent render (from ABOUT)")
        return(
            <div className="about">
            <h1>About us</h1>
            <h2>Welcome to the Namaste Food app !</h2>
            <UserClass/>
        </div>
        )
    }
}

export default About; 