import {useState} from 'react';

function Counter() {
    const [count, setCount] = useState(0)

    return (
        <div>
            <h2>Счётчик: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Добавить</button>
            <button onClick={() => setCount(0)}>Сбросить</button>
        </div>
    );
}

export default Counter;