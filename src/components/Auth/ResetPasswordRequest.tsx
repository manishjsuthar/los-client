import React, { useState } from 'react';

const ResetPasswordRequest: React.FC = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logic to handle password reset request goes here
        setMessage('Password reset link has been sent to your email.');
    };

    return (
        <div className="reset-password-request">
            <h2>Reset Password</h2>
            <form onSubmit={handleSubmit}>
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
                <button type="submit">Request Password Reset</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
};

export default ResetPasswordRequest;