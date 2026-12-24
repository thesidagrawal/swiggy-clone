const Contact = () =>{
    return(
        <div className="contact">
            <h1>Contact us</h1>
            <form>
                <input type='text' placeholder="Enter your name" className="border border-gray-400 p-2 rounded-xs m-2"/>
                <input type='text' placeholder="Enter your phone" className="border border-gray-400 p-2 rounded-xs m-2"/>
                <button type='submit' className="border border-gray-400 p-2 rounded-lg m-2 bg-fuchsia-300">Submit</button>
            </form>
        </div>
    )
}

export default Contact;