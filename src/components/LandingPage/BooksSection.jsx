import React, { useState } from 'react';
import { booksData } from '../../data/mockData';

const BooksSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBook, setSelectedBook] = useState(null);

  // Extract unique categories
  const categories = ["All", ...new Set(booksData.map(book => book.category))];

  // Filter books logic
  const filteredBooks = booksData.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const availableBooks = filteredBooks.filter(book => book.status === 'Available');
  const soldOutBooks = filteredBooks.filter(book => book.status === 'Sold Out');

  const openModal = (book) => {
    setSelectedBook(book);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  const closeModal = () => {
    setSelectedBook(null);
    document.body.style.overflow = 'auto';
  };

  const BookCard = ({ book }) => (
    <div className="book-card" onClick={() => openModal(book)}>
      <div className="book-image-container">
        <img src={book.image} alt={book.title} className="book-image" />
        {book.status === 'Sold Out' && (
          <div className="sold-out-overlay">
            <span>Sold Out</span>
          </div>
        )}
      </div>
      <div className="book-info">
        <div className="book-meta">
          <span className="book-category">{book.category}</span>
          <span className="book-rating">★ {book.rating}</span>
        </div>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <div className="book-footer">
          <div className="book-price">{book.price}</div>
          <span className={`book-status ${book.status === 'Available' ? 'status-available' : 'status-soldout'}`}>
            {book.status}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="books-section section">
      <div className="container">
        <h2 className="section-title">Explore Our Collection</h2>
        
        {/* Search and Filter Controls */}
        <div className="filter-container">
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Search by title or author..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          
          <div className="category-filters">
            {categories.map(category => (
              <button 
                key={category} 
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {availableBooks.length > 0 && (
          <>
            <h3 className="subsection-title">Available Books</h3>
            <div className="books-grid">
              {availableBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </>
        )}

        {soldOutBooks.length > 0 && (
          <div style={{ marginTop: '5rem' }}>
            <h3 className="subsection-title">Sold Out Classics</h3>
            <div className="books-grid">
              {soldOutBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        )}

        {availableBooks.length === 0 && soldOutBooks.length === 0 && (
          <div className="no-results">
            <p>No books found matching your criteria.</p>
            <button className="reset-btn" onClick={() => {setSearchTerm(""); setSelectedCategory("All");}}>
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Book Details Modal */}
      {selectedBook && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeModal}>×</button>
            
            <div className="modal-body">
              <div className="modal-image-wrapper">
                <img src={selectedBook.image} alt={selectedBook.title} className="modal-book-image" />
              </div>
              
              <div className="modal-details">
                <div className="modal-header">
                  <span className="modal-category">{selectedBook.category}</span>
                  <div className="modal-rating">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(selectedBook.rating) ? "star filled" : "star"}>★</span>
                    ))}
                    <span className="rating-value">({selectedBook.rating})</span>
                  </div>
                </div>
                
                <h2 className="modal-title">{selectedBook.title}</h2>
                <p className="modal-author">By {selectedBook.author}</p>
                
                <p className="modal-description">{selectedBook.description}</p>
                
                <div className="modal-footer">
                  <div className="modal-price">{selectedBook.price}</div>
                  {selectedBook.status === 'Available' ? (
                    <button className="add-to-cart-btn">Add to Cart</button>
                  ) : (
                    <button className="sold-out-btn" disabled>Sold Out</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default BooksSection;
