// components/GuestShortener.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const GuestShortener = ({ guestUrls, addGuestUrl, setIsAuthenticated, setUser }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

 useEffect(() => {
       async function guestAuth() {
        fetch("/api/auth/guest", {
          method: "GET",
          credentials: "include",      
        })
           .then((res) => res.json())
           .then((data) => {
             if (data.success) {  
              setIsAuthenticated(true);
              setUser(data.user);
             } else {
               setIsAuthenticated(false);
               setUser(null);
             }
           })
           .catch((error) => {
             console.error("Error fetching auth status:", error);
           });
      }
      guestAuth();
   }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if guest has reached the limit
    if (guestUrls.length >= 5 && user?.role === "guest") {
      setError('Guest users can only create up to 5 shortened URLs. Please sign up for unlimited access.');
      return;
    }
    
    if (!originalUrl) {
      setError('Please enter a URL');
      return;
    }
    
    // Validate URL format
    try {
      new URL(originalUrl);
    } catch (_) {
      setError('Please enter a valid URL');
      return;
    }
    
    fetch('/api/write/shorten/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: "include",
      body: JSON.stringify({ originalUrl })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const generatedShortUrl = `http://localhost:5000/${data.url.shortId}`;
        setShortUrl(generatedShortUrl);
        addGuestUrl({
          id:data.url._id,
          originalUrl,
          shortId: generatedShortUrl,
          createdAt: data.url.createdAt,
        });
      }else{
        setError(data.message);
      }
    })  
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="guest-container">
      <div className="guest-header">
        <h1>Shorten URLs as a Guest</h1>
        <p>Create shortened URLs without an account. <strong>Note:</strong> Guest users are limited to 5 URLs and cannot view analytics.</p>
        <div className="guest-limit">
          <div className="limit-bar">
            <div 
              className="limit-progress" 
              style={{ width: `${(guestUrls.length / 5) * 100}%` }}
            ></div>
          </div>
          <p>{guestUrls.length} of 5 URLs created</p>
        </div>
      </div>
      
      <div className="url-shortener-form">
        <h2>Shorten a URL</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="Paste your long URL here"
            />
            <button type="submit" disabled={guestUrls.length >= 5}>Shorten</button>
          </div>
          {error && <div className="error-message">{error}</div>}
        </form>
        
        {shortUrl && (
          <div className="short-url-result">
            <p>Your shortened URL:</p>
            <div className="short-url-display">
              <span>{shortUrl}</span>
              <button onClick={() => copyToClipboard(shortUrl)}>Copy</button>
            </div>
          </div>
        )}
      </div>
      
      {guestUrls.length > 0 && (
        <div className="guest-urls">
          <h2>Your Guest URLs</h2>
          <div className="urls-list">
            {guestUrls.map(url => (
              <div key={url.id} className="url-card">
                <div className="url-original">
                  <a href={url.originalUrl} target="_blank" rel="noopener noreferrer">
                    {url.originalUrl.length > 50 
                      ? `${url.originalUrl.substring(0, 50)}...` 
                      : url.originalUrl}
                  </a>
                </div>
                <div className="url-short">
                  <a href={url.shortUrl} target="_blank" rel="noopener noreferrer">
                    {url.shortUrl}
                  </a>
                  <button onClick={() => copyToClipboard(url.shortUrl)}>Copy</button>
                </div>
                <div className="url-date">
                  Created: {new Date(url.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="guest-promo">
        <h3>Want more features?</h3>
        <p>Sign up for a free account to:</p>
        <ul>
          <li>Create unlimited shortened URLs</li>
          <li>Track clicks and analytics</li>
          <li>View your URL history</li>
          <li>Access advanced features</li>
        </ul>
        <div className="promo-actions">
          <Link to="/signup" className="cta-btn primary">Sign Up Now</Link>
          <Link to="/login" className="cta-btn secondary">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default GuestShortener;