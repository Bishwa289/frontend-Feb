import { configureStore, createSlice } from '@reduxjs/toolkit'

//Newer way of writing redux

const userSlice = createSlice({
    name: "user",
    initialState: {
        username: "Gamana",
        balance: 25000,
    },
    reducers: {
        addMoney(state, action) {
            state.balance += action.payload;
        },
        removeMoney(state, action) {
            state.balance -= action.payload;
        },
    },
});

export const { addMoney, removeMoney } = userSlice.actions;
const store = configureStore({
    reducer: {
        user: userSlice.reducer,
    },
});
export default store;









//Older way of writing redux

// import { createStore } from "redux";

// /*
// |--------------------------------------------------------------------------
// | INITIAL STATE
// |--------------------------------------------------------------------------
// | The initial state represents the default data stored in the Redux store
// | when the application starts for the first time.
// |
// | Here we are storing details of a user:
// | - username : Name of the account holder
// | - balance  : Current account balance
// |--------------------------------------------------------------------------
// */
// const initialState = {
//     user: {
//         username: "Gamana",
//         balance: 25000,
//     },
// };

// /*
// |--------------------------------------------------------------------------
// | ACTION CREATORS
// |--------------------------------------------------------------------------
// | Action creators are functions that create and return action objects.
// |
// | An action object tells the reducer:
// | 1. What operation should be performed (type)
// | 2. What data is required for that operation (payload)
// |--------------------------------------------------------------------------
// */

// /*
// | Creates an action for depositing money into the account.
// |
// | Example:
// | addMoney(5000)
// |
// | Returns:
// | {
// |   type: "addMoney",
// |   payload: 5000
// | }
// */
// export const addMoney = (amt) => ({
//     type: "addMoney",
//     payload: amt,
// });

// /*
// | Creates an action for withdrawing money from the account.
// |
// | Example:
// | removeMoney(2000)
// |
// | Returns:
// | {
// |   type: "removeMoney",
// |   payload: 2000
// | }
// */
// export const removeMoney = (amt) => ({
//     type: "removeMoney",
//     payload: amt,
// });

// /*
// |--------------------------------------------------------------------------
// | REDUCER
// |--------------------------------------------------------------------------
// | A reducer is a pure function responsible for updating the state.
// |
// | Parameters:
// | state  -> Current state of the Redux store
// | action -> Object describing what operation to perform
// |
// | The reducer:
// | 1. Reads the action type
// | 2. Performs the required state update
// | 3. Returns a NEW state object
// |
// | NOTE:
// | Never modify the existing state directly.
// | Always return a new state object.
// |--------------------------------------------------------------------------
// */
// function reducer(state = initialState, action) {

//     /*
//     | switch statement checks the type of action received
//     | and executes the corresponding logic.
//     */
//     switch (action.type) {

//         /*
//         ---------------------------------------------------------------
//         | DEPOSIT MONEY
//         ---------------------------------------------------------------
//         | Adds the payload amount to the existing balance.
//         |
//         | Example:
//         | Current Balance = 25000
//         | Payload = 5000
//         | New Balance = 30000
//         ---------------------------------------------------------------
//         */
//         case "addMoney":
//             return {
//                 user: {
//                     username: state.user.username,
//                     balance: state.user.balance + action.payload,
//                 },
//             };

//         /*
//         ---------------------------------------------------------------
//         | WITHDRAW MONEY
//         ---------------------------------------------------------------
//         | Subtracts the payload amount from the existing balance.
//         |
//         | Example:
//         | Current Balance = 25000
//         | Payload = 3000
//         | New Balance = 22000
//         ---------------------------------------------------------------
//         */
//         case "removeMoney":
//             return {
//                 user: {
//                     username: state.user.username,
//                     balance: state.user.balance - action.payload,
//                 },
//             };

//         /*
//         ---------------------------------------------------------------
//         | DEFAULT CASE
//         ---------------------------------------------------------------
//         | If the reducer receives an unknown action type,
//         | it simply returns the current state without any changes.
//         ---------------------------------------------------------------
//         */
//         default:
//             return state;
//     }
// }

// /*
// |--------------------------------------------------------------------------
// | STORE CREATION
// |--------------------------------------------------------------------------
// | createStore() creates a Redux store and connects it with the reducer.
// |
// | The store:
// | - Holds the complete application state
// | - Allows dispatching actions
// | - Notifies components when state changes
// |--------------------------------------------------------------------------
// */
// const store = createStore(reducer);

// /*
// |--------------------------------------------------------------------------
// | EXPORT STORE
// |--------------------------------------------------------------------------
// | Makes the Redux store available to other files so that
// | React components can access and update the state.
// |--------------------------------------------------------------------------
// */
// export default store;