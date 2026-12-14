import { applyMiddleware, createStore } from 'redux';
import { thunk } from 'redux-thunk';

let initialState = {
    data: []
}

function userReducer(state = initialState, action) {
    if (action.type === "add") {
        return { ...state, data: action.payload };
    }else {
        return state;
    }
}

let store = createStore(userReducer, applyMiddleware(thunk));

export default store;