import { useState, useEffect } from "react";
import { RESTAURANT_LIST_URL } from "./constants";

const useFetchBody = () => {
    const [resData, setResData] = useState(null);

    const fetchBody = async () => {
        try{
            const data = await fetch(RESTAURANT_LIST_URL);
            const toJson = await data.json();
            setResData(toJson);
        }
        catch(error){
            console.log('unable to fetch the data' + error);
        }
    }

    useEffect(() => {
        fetchBody();
    }, []);

    return resData;
}

export default useFetchBody;
