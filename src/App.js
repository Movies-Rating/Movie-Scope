import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MovieList from './components/MovieList';
import SearchResults from './components/SearchReasults';
import MovieDetail from './components/MovieDetail';
import About from './components/About';
import Favorites from './components/Favorites';
import Footer from './components/Footer';
import Login from './components/Login';
import SignUp from './components/SingUp';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/search/:query" element={<SearchResults />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      
      </Routes>
      <Footer />
    </>
  );
}

export default App;
