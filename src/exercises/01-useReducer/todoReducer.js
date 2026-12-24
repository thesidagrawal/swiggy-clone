export const initialState = {
    todos: [],
    filter: 'all',
};

// TODO: handle 'added', 'toggled', 'deleted', 'filterChanged', 'clearedCompleted'.
// Throw on unknown actions. Never mutate `state`.
export function todoReducer(state, action) {
    return state;
}

// TODO: return only the todos that match state.filter
export function selectVisibleTodos(state) {
    return state.todos;
}

// TODO: count the todos that are not done
export function selectItemsLeft(state) {
    return 0;
}
