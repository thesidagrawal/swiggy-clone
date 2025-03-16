import sum from "../Sum"

test("To check the sum function is working properly", () => {
    const sumOfNum = sum(3,5);

    //Assertion
    expect(sumOfNum).toBe(8);
})