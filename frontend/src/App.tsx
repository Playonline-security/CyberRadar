import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { DefaultLayout } from "@/layouts/DefaultLayout";
import {
  GuestRoute,
  ProtectedRoute,
} from "@/components/routing/RouteGuards";
import Home from "@/pages/Home";
import Explore from "@/pages/Explore";
import PublicationDetail from "@/pages/PublicationDetail";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/registro"
            element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            }
          />

          <Route path="/" element={<DefaultLayout />}>
            <Route index element={<Home />} />
            <Route element={<ProtectedRoute />}>
              <Route path="explorar" element={<Explore />} />
              <Route path="publicacion/:slug" element={<PublicationDetail />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
