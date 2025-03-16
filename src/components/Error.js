import {useRouteError} from 'react-router-dom';

const Error = () => {

    const error = useRouteError();
    return(
        <div>
            <h1>{error.status}</h1>
        </div>
    )
}

export default Error;