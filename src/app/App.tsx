import React from 'react';


import '../app/index.css'

import Header from '../components/header/Header'
import Footer from '../components/Footer/Footer'
import RecipesCatalog from '../components/catalog/RecipesCatalog.tsx'
import Resipes from '../pages/landing/pages/block/Resipes'
import FridgeCook from '../pages/landing/pages/block/FridgeCook'
import CatalogRecipes from '../pages/landing/pages/block/CatalogRecipes'
import Constructor from '../pages/landing/pages/block/Constructor'
import Newresepts from '../pages/landing/pages/block/Newresepts'
import PopularRecipes from '../pages/landing/pages/block/PopularRecipes'



const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header/>
      <Constructor/>
      <FridgeCook/>
      <Newresepts/>
      <PopularRecipes/>
      <CatalogRecipes/> 
      <Resipes/>
      <Footer/>
      <RecipesCatalog/>
    </div>
  );
};

export default App;