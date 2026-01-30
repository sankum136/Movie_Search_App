import { useState } from "react";
import { searchMovie } from "../api/omdbApi";
import { useNavigate } from "react-router-dom";
import "./MovieSearch.css";

function MovieSearch() {
    const [title, setTitle] = useState("");
    const [movie, setMovie] = useState(null);
    const [error, setError] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();
        setError("");
        setMovie(null);

        if (!title.trim()) return;

        try {
            const res = await searchMovie(title);
            if (res.data.Response === "False") {
                setError(res.data.Error);
            } else {
                setMovie(res.data);
            }
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="movie-search-page">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-9 col-lg-7">
                        <div className="card search-card shadow-lg border-0 rounded-4">
                            <div className="card-body p-4 p-md-5">
                                <h2 className="text-center mb-4 fw-bold">🎬 Movie Search</h2>

                                <form onSubmit={handleSearch} className="mb-4">
                                    <div className="input-group input-group-lg">
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter movie name..."
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            required
                                        />
                                        <button className="btn btn-primary fw-semibold px-4">
                                            Search
                                        </button>
                                    </div>
                                </form>

                                {error && (
                                    <div className="alert alert-danger text-center" role="alert">
                                        {error}
                                    </div>
                                )}

                                {movie && (
                                    <div className="card movie-result-card border-0 mt-4 animate__animated animate__fadeIn">
                                        <div className="row g-0 align-items-center">
                                            <div className="col-md-4 text-center">
                                                {movie.Poster !== "N/A" ? (
                                                    <img
                                                        src={movie.Poster}
                                                        className="img-fluid rounded shadow-sm"
                                                        alt={movie.Title}
                                                        style={{ maxHeight: "300px", objectFit: "cover" }}
                                                    />
                                                ) : (
                                                    <div className="bg-secondary text-white d-flex align-items-center justify-content-center rounded" style={{ height: "200px" }}>
                                                        No Poster
                                                    </div>
                                                )}
                                            </div>
                                            <div className="col-md-8 text-center text-md-start">
                                                <div className="card-body">
                                                    <h3 className="card-title h4 fw-bold">{movie.Title}</h3>
                                                    <p className="card-text text-muted mb-2">
                                                        <small>{movie.Year} • {movie.Genre}</small>
                                                    </p>
                                                    <p className="card-text">{movie.Plot}</p>
                                                    <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                                                        <span className="badge bg-warning text-dark me-2">
                                                            ⭐ {movie.imdbRating}
                                                        </span>
                                                        <span className="text-muted small">IMDb Rating</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieSearch;