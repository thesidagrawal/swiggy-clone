import { useState, useEffect } from "react";

const useFetchBody = () => {
    const [resData, setResData] = useState(null);

    const fetchBody = async () => {
        try{
            const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6456464&lng=77.2174193&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
            const toJson = await data.json();
            setResData(toJson);
            console.log(toJson);
        }
        catch(error){
            console.log('unable to fetch the data' + error);
        }
    }

    useEffect(() => {
        fetchBody();
    }, []);
    
    console.log(resData);
    return resData;
}

export default useFetchBody;