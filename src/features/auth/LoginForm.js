import {useState} from 'react';
import {login} from '../../api/auth'
import {useNavigate} from "react-router-dom";

function LoginForm(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await login(username, password);
            localStorage.setItem('access_token', data.access);
            localStorage.setItem('refresh_token', data.refresh);
            navigate('/http://127.0.0.1:8000/api/drf/profile/')
            console.log('Login completed')

        } catch (err){
            setError(err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Вход</h2>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <input
            type='text'
            placeholder='Login'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />
            <input
            type='password'
            placeholder='Password'
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            />
            <button type='submit'>Войти</button>
        </form>
    );
}

export default LoginForm