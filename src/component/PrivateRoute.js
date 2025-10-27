import {Navigate} from "react-router-dom";

function PrivateRoute({children}){
    const token = localStorage.getItem('access_token')
    return token ? children : <Navigate to='/http://127.0.0.1:8000/api/drf/login/'/>
}

export default PrivateRoute