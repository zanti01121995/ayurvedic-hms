import React        from "react";
import ReactDOM     from "react-dom/client";
import App          from "./App";
import { AuthProvider } from "./context/AuthContext";
import { AppProvider }  from "./context/AppContext";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* AuthProvider must wrap AppProvider so usePatients can check auth state */}
    <AuthProvider>
      <AppProvider>
        <App />
      </AppProvider>
    </AuthProvider>
  </React.StrictMode>
);
