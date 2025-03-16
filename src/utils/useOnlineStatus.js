import { useEffect, useState } from "react";

const useOnlineStatus = () => {

    const [onlineStatus, setOnlineStatus] = useState(true);

    useEffect(() => {
        window.addEventListener("online", () => {
            //set onlineStatus as ONLINE / TRUE
            setOnlineStatus(true);
        })
        window.addEventListener("offline", () => {
            //set onlineStatus as OFFLINE / FALSE
            setOnlineStatus(false);
        })
    }, [])

    return onlineStatus;
}

export default useOnlineStatus;