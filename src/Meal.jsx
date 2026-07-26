
import React from 'react'
import Nav from './meal_components/Nav'
import Hero from './meal_components/Hero';
import Category from './meal_components/Category';
import Footer from './meal_components/Footer';
import "./assets/meal.css";

import { useState, useEffect } from 'react';

const Meal = () => {

    // we need three states to fetch from api to react

    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);

    function fetch_meal(){
        fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
        .then(function(res){return res.json()})
        .then(function(data){
            // if data comes back, update state
            setCategories(data.categories);
            setError(false);
            setLoading(false);
        })
        .catch(function(err){
            setCategories([]);
            setError(true);
            setLoading(false);
        })
    }

    useEffect(function(){
        fetch_meal()
    }, [])


  return (
    <>  
        <Nav />
        <Hero />
        <Category loading={loading} error={error} categories={categories} />
        <Footer />
    </>
  );
}

export default Meal