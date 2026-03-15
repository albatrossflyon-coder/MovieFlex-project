import { useState, useEffect } from 'react';
import './App.css';
import Row from './components/Row';
import Login from './components/Login';
import Navbar from './components/Navbar';
import MovieModal from './components/MovieModal';
import requests from './requests';
import { auth, db } from './firebase';
import Footer from './components/Footer';

function App() {
  const [user, setUser]                 = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchlist, setWatchlist]       = useState([]);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return () => unsubscribe();
  }, []);

  // Live watchlist listener
  useEffect(() => {
    if (!user) return;
    const unsub = db
      .collection('users')
      .doc(user.uid)
      .collection('watchlist')
      .orderBy('addedAt', 'desc')
      .onSnapshot((snap) => {
        setWatchlist(snap.docs.map((d) => d.data()));
      });
    return () => unsub();
  }, [user]);

  if (!user) return <Login />;

  return (
    <div className="App">
      <Navbar />
      <div className="app__rows">
        {watchlist.length > 0 && (
          <Row
            title="My List"
            movies={watchlist}
            onMovieClick={setSelectedMovie}
          />
        )}
        <Row title="Trending Now"  fetchUrl={requests.fetchTrending}   onMovieClick={setSelectedMovie} />
        <Row title="Now Playing"   fetchUrl={requests.fetchNowPlaying} onMovieClick={setSelectedMovie} />
        <Row title="Top Rated"     fetchUrl={requests.fetchTopRated}   onMovieClick={setSelectedMovie} />
      </div>
      <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      <Footer />
    </div>
  );
}

export default App;
