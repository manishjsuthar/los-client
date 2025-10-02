import React from 'react';

const Alerts: React.FC<{ messages: string[] }> = ({ messages }) => {
    return (
        <div className="alerts">
            {messages.length > 0 && (
                <ul>
                    {messages.map((message, index) => (
                        <li key={index} className="alert">
                            {message}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Alerts;