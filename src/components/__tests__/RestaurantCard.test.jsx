import RestaurantCard, { withPromotedLabel } from "../RestaurantCard"
import restaurantData from './../mocks/restaurantCard.json'
import { screen, render } from "@testing-library/react"
import "@testing-library/jest-dom"

describe('Should restaruant card render', () => {
    it('Should render restaurant card with passed data', () => {
        render(<RestaurantCard resData={restaurantData.resData} />)
        // query
        const resName = screen.getByText('Pizza Hut');

        //assert
        expect(resName).toBeInTheDocument();
    })
})

describe('Should promoted label rendered', () => {
    it('Should render the promoted label HOC', () => {
        const Component = withPromotedLabel(RestaurantCard); 
        render(<Component resData={restaurantData.resData} />)

        //query
        const label = screen.getByText('OPEN');

        //assert
        expect(label).toBeInTheDocument();
    })
})