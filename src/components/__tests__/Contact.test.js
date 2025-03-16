import { render, screen } from "@testing-library/react"
import Contact from "../Contact"
import "@testing-library/jest-dom"

test('Has the Contact component loaded', () => {
    render(<Contact />);

    const heading = screen.getByRole('heading');
    expect(heading).toBeInTheDocument();
})

test('Has Contact component correctly rendered', () => {
    render(<Contact />);

    const heading = screen.getByRole('heading');
    expect(heading).toBeInTheDocument;

    const input = screen.getAllByRole("textbox");
    expect(input.length).toBe(2);

    const submit = screen.getByRole("button");
    expect(submit).toBeInTheDocument;
})