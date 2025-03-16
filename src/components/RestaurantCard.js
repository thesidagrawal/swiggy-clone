import { addItem } from "../utils/cartSlice";
import { CDN_URL } from "../utils/constants";
import {useDispatch} from 'react-redux';

const RestaurantCard = (props) => {
    const {resData} = props;
    const {name, cuisines, avgRating, cloudinaryImageId} = resData?.info;
    const {deliveryTime} = resData?.info?.sla;

    console.log(props);

    return(
        <div className='m-4 p-4 w-[240px] bg-slate-200 rounded-lg shadow-xl hover:bg-slate-400 hover:cursor-pointer'>
            <img className='rounded-lg' src={CDN_URL+cloudinaryImageId}/>
            <h3 className="font-bold py-4 text-lg">{name}</h3>
            <h4>{cuisines.join(', ')}</h4>
            <h4>{avgRating}</h4>
            <h4>{deliveryTime} minutes</h4>
        </div>
    )
}

export const withPromotedLabel = (RestaurantCard) => {
    return(props) => {
        return(
            <div>
                <label className="absolute bg-green-400 text-white m-2 p-2 rounded-xl">OPEN</label>
                <RestaurantCard {...props}/>
            </div>
        )
    }
}

export default RestaurantCard;