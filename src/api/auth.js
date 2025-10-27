export async function login(username, password) {

    const response = await fetch('http://127.0.0.1:8000/api/drf/login/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({username, password}),
    });

    if (!response.ok) {
        throw new Error('Wrong username or password');
    }

    return await response.json();
}

