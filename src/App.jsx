import { RouterProvider, ScrollRestoration } from "react-router";
import router from "./routes.jsx";

function App() {
  return (
    <RouterProvider router={router}>
      <ScrollRestoration />
    </RouterProvider>
  );
}

export default App;
