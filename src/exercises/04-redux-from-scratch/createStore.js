// TODO: implement a minimal Redux store. See README.md.
export function createStore(reducer, preloadedState) {
    return {
        getState: () => undefined,
        dispatch: (action) => action,
        subscribe: (listener) => () => {},
    };
}

// TODO: combine several slice reducers into one root reducer
export function combineReducers(reducers) {
    return (state = {}, action) => state;
}
