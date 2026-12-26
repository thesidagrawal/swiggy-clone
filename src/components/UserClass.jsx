import React from 'react';
import UserContext from '../utils/UserContext';

class UserClass extends React.Component{
    constructor(props){
        super(props);

        this.state = {
            count : 6,
            userObj : {
                name : '',
                location : '',
                avatar_url : '',
            }
        }

        console.log("Child constructor (from UserClass)")
    }

    async fetchGithubUser(){
        const user = await fetch("https://api.github.com/users/thesidagrawal");
        const userToJson = await user.json();
        console.log(userToJson)
        this.setState({
            userObj : userToJson,
        })
    }

    componentDidMount(){
        const name = this.props.name;
        console.log(name + "Child component did mount");
        // API call
        this.fetchGithubUser();
    }

    componentDidUpdate(){
        console.log("User component got updated")
    }

    componentWillUnmount(){
        console.log("You shifted to a different page, component unmounted")
    }

    render(){
        const {name, location, avatar_url} = this.state.userObj;

        console.log("Child render (from UserClass)")
        
        return(
            <div className="user-card">
            <img src={avatar_url} />
            <h2>Name: {name}</h2>
            <h3>Location: {location}</h3>
            <h4>Contact:  @thesidagrawal</h4>
            <UserContext.Consumer>
                {({loggedInUser}) => <h3 className='font-extrabold'>{loggedInUser}</h3>}
            </UserContext.Consumer>
            <h5>Count : {this.state.count}</h5>
            <button onClick={() => {
                this.setState(
                    {count : this.state.count + 1}
                )
            }}>Increase count</button>
        </div>
        )
    }
}

export default UserClass;