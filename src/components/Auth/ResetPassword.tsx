import React, { useState } from 'react';

const ResetPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleResetPassword = (e: any) => {
        e.preventDefault();
        // Logic for resetting the password goes here
        setMessage('If an account with that email exists, a reset link will be sent.');
    };

    return (
        <div className="reset-password">
            <h2>Reset Password</h2>
            <form onSubmit={e => handleResetPassword(e)}>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Reset Password</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
};

export default ResetPassword;