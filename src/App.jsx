import React from 'react';
import './App.css';
import WelcomeMy from './components/Welcome/Welcome';
import HeaderMy from './components/Header/Header';
import ArticleMy from './components/Article/Article';

// Move each BEM block to a separate component (file) and import them here

function App() {
  return (
    <main className="app">
      <WelcomeMy />
      <HeaderMy />
      <ArticleMy />
    </main>
  );
}

export default App;
