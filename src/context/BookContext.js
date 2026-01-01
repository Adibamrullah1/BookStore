import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from API on mount
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        // Transform API data to match our Book model
        const mappedBooks = response.data.map((post) => ({
          id: post.id.toString(),
          title: post.title,
          author: `User ID: ${post.userId}`,
          description: post.body,
          price: (Math.floor(Math.random() * 500) + 50) * 1000, // Random price 50k - 550k
        }));
        setBooks(mappedBooks);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const addBook = (title, author, description, price, callback) => {
    // Generate a temporary ID
    const newBook = {
      id: Math.floor(Math.random() * 99999).toString(),
      title,
      author,
      description,
      price: parseInt(price) || 0,
    };
    
    // Optimistic Update: Add to local state immediately
    setBooks([newBook, ...books]);
    
    if (callback) callback();
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const editBook = (id, title, author, description, price, callback) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, title, author, description, price: parseInt(price) || 0 } : book
      )
    );
    if (callback) callback();
  };

  return (
    <BookContext.Provider value={{ books, addBook, deleteBook, editBook, loading }}>
      {children}
    </BookContext.Provider>
  );
};

export default BookContext;
