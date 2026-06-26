import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { authAPI } from './services/api';

// Pages
import Login from './pages/Login';
import Home from './pages/Home';
import MovieCatalog from './pages/MovieCatalog';
import MovieDetails from './pages/MovieDetails';
import Profile from './pages/Profile';
import OtherUserProfile from './pages/OtherUserProfile';
import SearchResults from './pages/SearchResults';
import MyLists from './pages/MyLists';
import ListDetails from './pages/ListDetails';
import ActorsDirectory from './pages/ActorsDirectory';
import AccountSettings from './pages/AccountSettings';
import Layout from './components/Layout';

function App() {
  const { token, setUser, setLoading, setError } = useAuthStore();

  useEffect(() => {
    if (token && !useAuthStore.getState().user) {
      setLoading(true);
      authAPI
        .getCurrentUser()
        .then((res) => {
          setUser(res.data);
        })
        .catch((err) => {
          setError(err.response?.data?.detail || 'خطا در دریافت اطلاعات کاربر');
          sessionStorage.removeItem('token');
        })
        .finally(() => setLoading(false));
    }
  }, [token, setUser, setLoading, setError]);

  const isAuthenticated = !!token;

  return (
    <BrowserRouter>
      <Routes>
        {!isAuthenticated ? (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        ) : (
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<MovieCatalog />} />
            <Route path="/movies/:id" element={<MovieDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/:userId" element={<OtherUserProfile />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/lists" element={<MyLists />} />
            <Route path="/lists/:listId" element={<ListDetails />} />
            <Route path="/actors" element={<ActorsDirectory />} />
            <Route path="/settings" element={<AccountSettings />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Route>
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
