import React from 'react';

class UserClassAgain extends React.Component{
    constructor(props){
        super(props);
        console.log(this.props)
    }
    render(){
        return(
        <div className='user-card'>
            <h1>Siddharth Agrawal</h1>
            <h2>My age is 23</h2>
            <h3>I hail from Raipur</h3>
        </div>)
    }
}

export default UserClassAgain;