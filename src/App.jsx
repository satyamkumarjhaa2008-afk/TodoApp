import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "./mainpage.jsx";
import Login from "./components/Login.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Todo from "./components/todo.jsx";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <Main />
        </ProtectedRoute>
      ),
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/todos/:todoname",
      element: (
        <ProtectedRoute>
          <Todo />
        </ProtectedRoute>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
