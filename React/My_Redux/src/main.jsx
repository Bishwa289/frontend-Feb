import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import store from './store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store = {store}>
      <App />
    </Provider>
  </StrictMode>,
)

// # Redux Complete Data Flow

// Button Click

// ↓

// dispatch(addMoney(1000))

// ↓

// addMoney(1000)

// ↓

// returns

// {
// type: "addMoney",
// payload: 1000
// }

// ↓

// dispatch(action)

// ↓

// store.dispatch(action)

// ↓

// Redux automatically calls

// reducer(currentState, action)

// ↓

// Reducer executes logic

// ↓

// Reducer returns new state

// {
// user: {
// username: "Gamana",
// balance: 26000
// }
// }

// ↓

// Store saves returned state

// ↓

// Store notifies subscribers

// ↓

// useSelector detects change

// ↓

// Component re-renders

// ↓

// Updated UI displayed

// ---

// # Redux Components

// Store = Memory (Stores Application State)

// Reducer = Brain / Logic (Calculates New State)

// Action = Request (Describes What To Do)

// Action Creator = Function That Creates Action Objects

// Dispatch = Messenger (Sends Action To Redux)

// Provider = Bridge Between React And Redux

// useSelector = Reader (Reads Data From Store)

// useDispatch = Sender (Sends Actions To Store)

// ---

// # Redux Flow

// Component

// ↓

// Action Creator

// ↓

// Action

// ↓

// Dispatch

// ↓

// Store

// ↓

// Reducer

// ↓

// New State

// ↓

// Store Updated

// ↓

// useSelector

// ↓

// UI Re-render

// ---

// # Simple Analogy

// Store = Bank Account Register

// Reducer = Bank Manager

// Action = Deposit/Withdraw Request

// Dispatch = Clerk Delivering Request

// useSelector = Person Checking Balance

// Provider = Connection Between Bank And Customers

