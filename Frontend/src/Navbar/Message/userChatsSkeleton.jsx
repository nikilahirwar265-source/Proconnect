import React from "react";
import "../../Styles/Messages/userChatsSkeleton.css";

export function UserChatsSkeleton() {
    return (
        <div className="user-chat-skeleton">

            {/* Header */}
            <div className="chat-skeleton-header">
                <div className="skeleton-circle"></div>

                <div className="skeleton-user-info">
                    <div className="skeleton-line skeleton-name"></div>
                    <div className="skeleton-line skeleton-status"></div>
                </div>
            </div>

            {/* Messages */}
            <div className="chat-skeleton-messages">

                {/* Received message */}
                <div className="skeleton-message received"></div>

                {/* Sent message */}
                <div className="skeleton-message sent"></div>

                {/* Received message */}
                <div className="skeleton-message received small"></div>

                {/* Sent message */}
                <div className="skeleton-message sent medium"></div>

            </div>

            {/* Send Box */}
            <div className="chat-skeleton-sendbox">
                <div className="skeleton-input"></div>
                <div className="skeleton-send-button"></div>
            </div>

        </div>
    );
};

