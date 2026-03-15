import { useState, useEffect } from 'react';
import YouTube from 'react-youtube';
import axios from '../axios';
import { db, auth } from '../firebase';
import './MovieModal.css';

const API_KEY = process.env.REACT_APP_TMDB_API_KEY;

function MovieModal({ movie, onClose }) {
  const [details, setDetails]     = useState(null);
  const [trailerId, setTrailerId] = useState('');
  const [cast, setCast]           = useState([]);
  const [inWatchlist, setInWatchlist] = useState(false);

  const uid = auth.currentUser?.uid;

  // Fetch movie details, trailer, and cast
  useEffect(() => {
    if (!movie) return;
    setDetails(null);
    setTrailerId('');
    setCast([]);
    setInWatchlist(false);

    const mediaType = movie.media_type || (movie.first_air_date ? 'tv' : 'movie');
    const id = movie.id;

    async function fetchAll() {
      try {
        const [detailRes, videoRes, creditsRes] = await Promise.all([
          axios.get(`/${mediaType}/${id}?api_key=${API_KEY}&language=en-US`),
          axios.get(`/${mediaType}/${id}/videos?api_key=${API_KEY}&language=en-US`),
          axios.get(`/${mediaType}/${id}/credits?api_key=${API_KEY}&language=en-US`),
        ]);

        setDetails(detailRes.data);

        const trailer = videoRes.data.results.find(
          (v) => v.type === 'Trailer' && v.site === 'YouTube'
        );
        if (trailer) setTrailerId(trailer.key);

        setCast(creditsRes.data.cast?.slice(0, 12) || []);
      } catch (err) {
        console.error('Failed to fetch movie details', err);
      }
    }

    fetchAll();
  }, [movie]);

  // Check if movie is already in watchlist
  useEffect(() => {
    if (!movie || !uid) return;
    const ref = db.collection('users').doc(uid).collection('watchlist').doc(String(movie.id));
    ref.get().then((doc) => setInWatchlist(doc.exists));
  }, [movie, uid]);

  const toggleWatchlist = async () => {
    if (!uid) return;
    const ref = db.collection('users').doc(uid).collection('watchlist').doc(String(movie.id));
    if (inWatchlist) {
      await ref.delete();
      setInWatchlist(false);
    } else {
      await ref.set({
        id: movie.id,
        title: movie.title || movie.name,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
        overview: movie.overview,
        media_type: movie.media_type || (movie.first_air_date ? 'tv' : 'movie'),
        vote_average: movie.vote_average,
        addedAt: new Date(),
      });
      setInWatchlist(true);
    }
  };

  if (!movie) return null;

  const title = movie.title || movie.name;
  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original/${movie.backdrop_path}`
    : null;

  return (
    <div className="modal__overlay" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>✕</button>

        {trailerId ? (
          <YouTube
            videoId={trailerId}
            className="modal__youtube"
            opts={{ width: '100%', playerVars: { autoplay: 1, mute: 1 } }}
          />
        ) : backdrop ? (
          <img src={backdrop} alt={title} className="modal__backdrop" />
        ) : null}

        <div className="modal__info">
          <div className="modal__titleRow">
            <h2>{title}</h2>
            <button
              className={`modal__watchlist ${inWatchlist ? 'modal__watchlist--added' : ''}`}
              onClick={toggleWatchlist}
            >
              {inWatchlist ? '✓ In My List' : '+ My List'}
            </button>
          </div>

          <div className="modal__meta">
            {(details?.release_date || details?.first_air_date) && (
              <span>{(details.release_date || details.first_air_date).slice(0, 4)}</span>
            )}
            {details?.vote_average && (
              <span className="modal__rating">⭐ {details.vote_average.toFixed(1)} / 10</span>
            )}
            {details?.runtime && (
              <span>{Math.floor(details.runtime / 60)}h {details.runtime % 60}m</span>
            )}
            {details?.number_of_seasons && (
              <span>{details.number_of_seasons} Season{details.number_of_seasons > 1 ? 's' : ''}</span>
            )}
          </div>

          {details?.genres && (
            <div className="modal__genres">
              {details.genres.map((g) => (
                <span key={g.id} className="modal__genre">{g.name}</span>
              ))}
            </div>
          )}

          <p className="modal__overview">{movie.overview}</p>

          {cast.length > 0 && (
            <div className="modal__cast">
              <h3>Cast</h3>
              <div className="modal__castList">
                {cast.map((actor) => (
                  <div key={actor.id} className="modal__actor">
                    {actor.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185/${actor.profile_path}`}
                        alt={actor.name}
                      />
                    ) : (
                      <div className="modal__actorPlaceholder">👤</div>
                    )}
                    <p className="modal__actorName">{actor.name}</p>
                    <p className="modal__actorChar">{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
