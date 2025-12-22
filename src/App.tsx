import React from 'react';
import Header from './components/header/Header';

import './index.css'

import Block1 from './components/block/Block1'
import Block2 from './components/block/Block2'
import Block3 from './components/block/Block3'
import Block4 from './components/block/Block4'
import Block5 from './components/block/Block5'
import Block6 from './components/block/Block6'
import Footer from './components/Footer/Footer'
import RecipesCatalog from './components/catalog/RecipesCatalog'


const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Block1/>
      <Block2/>
      <Block3/>
      <Block4/>
      <Block5/>
      <Block6/>
      <Footer/>
      <RecipesCatalog/>
    </div>
  );
};

export default App;