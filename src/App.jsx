import React from 'react'
import ContactScreen from './Contacts/ContactScreen'
import { Route } from 'react-router'
import { Routes } from 'react-router'
import ChatScreen from './Messages/ChatScreen'
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css'

function App() {
    return (
        <>
            <Routes>
                <Route path="/"
                    element={<ContactScreen />}
                />
                <Route path="/contact/:contact_id/messages"
                    element={<ChatScreen />}
                />
            </Routes>
        </>
    )
}

export default App
