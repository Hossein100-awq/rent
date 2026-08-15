import React from 'react'
import SearchBar from './Search/ShowSearch'
import Favorite from './Favorite'
import SpecialBar from './SpecialBar'

const Home = () => {
  return (
    <div className='py-16'>
        <SearchBar/>
        <Favorite/>
        <SpecialBar/>
    </div>
  )
}

export default Home