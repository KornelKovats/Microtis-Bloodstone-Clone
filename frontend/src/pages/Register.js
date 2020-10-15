import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import '../styles/Register.css';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [kingdomname, setKingdomname] = useState('');
    return (
        <div className="register-container">
            <form className="register-form">
                <input type="text" placeholder="Username" id="username"/>
                <input type="text" placeholder="Password" id="password"/>
                <input type="text" placeholder="Kingdomname" id="kingdomname"/>
                <button type="submit">Register</button>
            </form>
        </div>
    )
}

export default Register
