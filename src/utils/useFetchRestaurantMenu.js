import { useEffect, useState } from "react";
import { MENU_URL } from "./constants";

const useFetchRestaurantMenu = (resId) => {

    //update in local state variable
    const [resInfo, setResInfo] = useState(null);

    //fetch the data
    const fetchData = async () => {
        try{
            const data = await fetch(MENU_URL + resId);
            const toJson = await data.json();
            setResInfo(toJson.data);
        }catch(error){
            console.error('Unable to fetch the menu : ' + error);
        }
    }
    useEffect(() => {
        fetchData();
    }, [resId])

    return resInfo;
}

export default useFetchRestaurantMenu;
