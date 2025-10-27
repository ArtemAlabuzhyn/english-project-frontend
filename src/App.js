import './App.css';
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import PrivateRoute from "./component/PrivateRoute";


function App() {
  return (
      <Router>
          <Routes>
              <Route path='/' element={<Navigate to='http://127.0.0.1:8000/api/drf/login/'/>} />
              <Route path='http://127.0.0.1:8000/api/drf/login/' element={<LoginPage/>}/>
              <Route path='http://127.0.0.1:8000/api/drf/profile/' element={
                  <PrivateRoute>
                      <ProfilePage/>
                  </PrivateRoute>
              }/>
          </Routes>
      </Router>
  );
}
export default App;

