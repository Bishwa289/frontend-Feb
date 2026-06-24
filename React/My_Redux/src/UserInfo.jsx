import React from 'react'
import { useSelector } from 'react-redux'

export default function UserInfo() {
    const data = useSelector((state) => state.user);
    return (
        <div>
            <h1>User Name: {data.username}</h1><h1>User Age: {data.balance}</h1>
        </div>
    )
}
//useSelector hook is used to access the data stored in 
// the Redux store