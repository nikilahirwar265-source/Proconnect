import { useState, useEffect } from "react";
import { useRef } from "react";
import "../../Styles/Messages/userChats.css"
import MicIcon from "@mui/icons-material/Mic";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import EmojiEmotionsIcon from "@mui/icons-material/EmojiEmotions";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { UserChatsSkeleton } from "./userChatsSkeleton";
import { apiFetch } from "../../api";

export function UsersChats() {
    const location = useLocation();


    const [userChats, setUserChats] = useState([]);
    const [sendMessage, setSendMessage] = useState("");
    const { userProfileId, username, profileImage, headline, currentProfileId } = location.state || {};
    const navigate = useNavigate();

    const userChatsData = async () => {
        try {

            const res = await apiFetch("/messages/userChats", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,
                    currentProfileId: currentProfileId
                })
            });

            const data = await res.json();
            console.log(data.userChats);
            setUserChats(data.userChats);

        } catch (err) {
            console.log(err);
        }

    }


    useEffect(() => {

        userChatsData();
    }, []);


    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [isListening, setIsListening] = useState(false);

    const fileInputRef = useRef(null);
    const recognitionRef = useRef(null);

    const emojis = [
        "😀", "😂", "😍", "🥰", "😊", "😎",
        "🤔", "😭", "👍", "👏", "❤️", "🔥",
        "🎉", "🙏", "💯", "😅", "🙌", "✨"
    ];

    const addEmoji = (emoji) => {
        setSendMessage((prev) => prev + emoji);
        setShowEmojiPicker(false);
    };

    // Select a file
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            setSelectedFile(file);
        }

        // Allows selecting the same file again
        e.target.value = "";
    };

    // Remove selected file
    const removeSelectedFile = () => {
        setSelectedFile(null);
    };

    // Speech-to-text microphone
    const handleMicClick = () => {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }

        // Stop listening if already active
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-IN";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;

            setSendMessage((prev) =>
                prev ? `${prev} ${transcript}` : transcript
            );
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);
        };

        recognition.onend = () => {
            setIsListening(false);
            recognitionRef.current = null;
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    // Support both populated and unpopulated sender IDs
    const getSenderId = (sender) => {
        return String(sender?._id ?? sender);
    };

    const formatMessageTime = (date) => {
        if (!date) return "";

        return new Date(date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    };



    const handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(sendMessage);

            const res = await apiFetch("/messages/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    receiverProfileId: userProfileId,
                    text: sendMessage,
                    currentProfileId: currentProfileId
                })
            });
            const data = await res.json();
            console.log(data);
            if (data.success) {
                setSendMessage("");
                userChatsData();
            }



        } catch (err) {
            console.log(err);
        }
    }

    // VisitUser Profile
    const goToUserProfile = async (userProfileId, username) => {
        navigate("/visitUserProfile", {
            state: {
                userProfileId: userProfileId,
                username: username
            }
        });

    }

    if (!username) {
        return <div className="chat-page"><UserChatsSkeleton /></div>
    }

    return (
        <div className="chat-page">

            {/* 1. USER PROFILE HEADER */}
            <header className="chat-header" onClick={() => {
                goToUserProfile(userProfileId, username);

            }}>
                <img
                    className="chat-profile-image"
                    src={profileImage}
                    alt="Profile"
                />

                <div className="chat-user-info">
                    <h3>{username}</h3>
                    <p>{headline || "No headline available"}</p>
                </div>
            </header>

            {/* 2. CHAT MESSAGES SECTION */}
            <section className="chat-messages">

                {userChats?.length > 0 ? (
                    userChats.map((userChat) => {
                        const isSender =
                            getSenderId(userChat.sender) ===
                            String(currentProfileId);

                        return (
                            <div
                                className={`message-row ${isSender ? "sent-row" : "received-row"
                                    }`}
                                key={userChat._id}
                            >
                                <div
                                    className={`message-bubble ${isSender ? "sent" : "received"
                                        }`}
                                >
                                    {userChat.text && (
                                        <p className="message-text">
                                            {userChat.text}
                                        </p>
                                    )}

                                    <span className="message-time">
                                        {formatMessageTime(userChat.createdAt)}
                                    </span>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="empty-chat">
                        <div className="empty-chat-icon">💬</div>
                        <h3>Start a conversation</h3>
                        <p>Send a message to get started.</p>
                    </div>
                )}

            </section>

            {/* 3. MESSAGE INPUT SECTION */}
            <footer className="chat-input-section">

                {/* Selected file preview */}
                {selectedFile && (
                    <div className="selected-file">
                        <AttachFileIcon fontSize="small" />

                        <span>{selectedFile.name}</span>

                        <button
                            type="button"
                            className="remove-file-btn"
                            onClick={removeSelectedFile}
                            aria-label="Remove attachment"
                        >
                            <CloseIcon fontSize="small" />
                        </button>
                    </div>
                )}

                {/* Emoji picker */}
                {showEmojiPicker && (
                    <div className="emoji-picker">
                        {emojis.map((emoji) => (
                            <button
                                type="button"
                                key={emoji}
                                className="emoji-option"
                                onClick={() => addEmoji(emoji)}
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                )}

                <form
                    className="chat-input-form"
                    onSubmit={(e) => {
                        e.preventDefault();

                        if (!sendMessage.trim() && !selectedFile) {
                            return;
                        }

                        // Keep your existing handleSubmit logic.
                        // File upload must also be handled by that function.
                        handleSubmit(e);
                    }}
                >
                    {/* Emoji */}
                    <button
                        type="button"
                        className="chat-action-btn"
                        title="Add emoji"
                        onClick={() =>
                            setShowEmojiPicker((prev) => !prev)
                        }
                    >
                        <EmojiEmotionsIcon />
                    </button>

                    {/* File chooser */}
                    <input
                        type="file"
                        ref={fileInputRef}
                        hidden
                        accept="image/*,video/*,.pdf,.doc,.docx"
                        onChange={handleFileChange}
                    />

                    <button
                        type="button"
                        className="chat-action-btn"
                        title="Attach file"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <AttachFileIcon />
                    </button>

                    {/* Message input */}
                    <input
                        type="text"
                        className="chat-text-input"
                        placeholder="Write a message..."
                        value={sendMessage}
                        onChange={(e) => setSendMessage(e.target.value)}
                    />

                    {/* Microphone */}
                    <button
                        type="button"
                        className={`chat-action-btn mic-btn ${isListening ? "mic-active" : ""
                            }`}
                        title="Speak your message"
                        onClick={handleMicClick}
                    >
                        <MicIcon />
                    </button>

                    {/* Send */}
                    <button
                        type="submit"
                        className="chat-send-btn"
                        title="Send message"
                    >
                        <SendIcon />
                    </button>
                </form>
            </footer>

        </div>
    );

}