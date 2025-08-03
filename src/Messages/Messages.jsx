import React from "react";
import "./Messages.css";

const Message = ({ emisor, id, texto, status, hora, deleteMessageById }) => {
    return (
        <div className="message-container">
            <div className={`message ${emisor === "YO" ? 'my-message' : 'other-message'}`}>
                <p className="message-text">{texto}</p>
                <span className="message-time">{hora}</span>
                <button onClick={() => deleteMessageById(id)} className="delete-button"><i className="bi bi-trash"></i></button>
            </div>
        </div>
    );
};

export default Message;
