import Header from "../Header";
import { screen, render, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom"
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import appStore from './../../utils/appStore';

describe('Header component', () => {
    it('Should load the login button', () => {
        render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>)

        //query
        const loginButton = screen.getByRole('button', {name: 'Login'});

        //assertion
        expect(loginButton).toBeInTheDocument();
    })

    it('Should change the login button to logout upon click', () => {
        
        //Render
        
        render(<BrowserRouter>
        <Provider store={appStore}>
        <Header />
        </Provider>
        </BrowserRouter>);

        //Query

        const loginButton = screen.getByRole('button', {name: 'Login'});
        fireEvent.click(loginButton);
        const logoutButton = screen.getByRole('button', {name: 'Logout'});
        
        //Assertion
        expect(logoutButton).toBeInTheDocument();
    })

    it('Should render cart items', () => {
        render(<BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>);

        const cartItems = screen.getByText(/Cart/);
        expect(cartItems).toBeInTheDocument();
    })
})