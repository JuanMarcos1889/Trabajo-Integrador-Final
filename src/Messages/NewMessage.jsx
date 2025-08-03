import React from 'react'
import ChatScreen from './ChatScreen'
import './NewMessages.css'


const NewMessage = ({ addNewMessage }) => {
    const handleSubmit = (event) => {
        event.preventDefault();
        const messageText = event.target.message.value;
        if (messageText.trim()) {
        addNewMessage(messageText);
        event.target.message.value = "";
        }
    };

    return (
        <form className="new-message-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Dejá tu huella en la pista..."
                id="message"
                name="message"
                required
                className="new-message-input"
            />
            <button type="submit" className="new-message-button">
                <i class="bi bi-send"></i>
            </button>
        </form>
    );
    };

export default NewMessage;