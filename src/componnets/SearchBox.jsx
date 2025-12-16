import React, { useState } from 'react'
import BooksList from './BooksList';
import BooksData from './Data';
import FavoriteBooks from './FavoriteBooks';


export default function SearchBox() {
const [favtitle, setFavTitle] = useState([]);

  let Searched = "";
  const [sections, setSections] = useState("");
  const normalized = sections.trim().toLowerCase();
const filteredBooks = BooksData.filter((book) =>
  book.Title.toLowerCase().includes(normalized)
);

const changeHandler = (event) =>{
Searched = event.target.value;
  }
  const submitHandler = () =>{
    setSections(Searched);
  }

  return (
    <>
      <input type="text" onChange={changeHandler} placeholder='search title' className='bg-white rounded-sm text-gray-800 w-60 absolute left-40 top-50 h-10'/>
      <button type='submit' onClick={submitHandler} className='absolute left-103 top-50 h-10 !bg-blue-500'>🔍</button>
        <div className={`absolute top-65 left-40 right-40 py-4 rounded-4xl ${favtitle.length>0 && 'right-100'}`}>
        { filteredBooks.map((item, index) => (
        <BooksList key={index} {...item}  favtitle={favtitle}  setFavTitle={setFavTitle} />
        ))}
        </div>
        ${favtitle.length > 0 &&
        <div className='absolute right-10 z-50 top-65 bg-blue-500 rounded-2xl'>
        <h3 className='text-white'>Favorite sections</h3>
        {favtitle.map((book, index) =>(
          <FavoriteBooks key={index} {...book}/>
        ) )}
      </div>}
      </>
  )
}
