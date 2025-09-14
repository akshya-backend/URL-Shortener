// components/Dashboard.js
import React, { useState, useEffect } from 'react';

const Dashboard = ({ user }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [urls, setUrls] = useState(user.history || []);
  const [error, setError] = useState('');



  const handleSubmit = (e) => {
    e.preventDefault();
    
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
    
    // Generate a short URL (mock)
       fetch('/api/write/shorten/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ originalUrl })
    })
    .then(res => res.json()) 
    .then(data => {
      console.log(data);
      
      if (data.success) {
        const generatedShortUrl = `http://localhost:5000/${data.shortCode}`;
        setShortUrl(generatedShortUrl);
      }
    })

    // Add to URL list
    const newUrl = {
      id: Date.now(),
      originalUrl,
      shortUrl: generatedShortUrl,
      clicks: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setUrls([newUrl, ...urls]);
    setOriginalUrl('');
    setError('');
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name}!</h1>
        <p>Create shortened URLs and track their performance.</p>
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
            <button type="submit">Shorten</button>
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
      
      <div className="urls-list">
        <h2>Your Recent URLs</h2>
        {urls.length === 0 ? (
          <p>You haven't created any shortened URLs yet.</p>
        ) : (
          <table className="urls-table">
            <thead>
              <tr>
                <th>Original URL</th>
                <th>Short URL</th>
                <th>Clicks</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {urls.map(url => (
                <tr key={url.id}>
                  <td>
                    <a href={url.originalUrl} target="_blank" rel="noopener noreferrer">
                      {url.originalUrl.length > 50 
                        ? `${url.originalUrl.substring(0, 50)}...` 
                        : url.originalUrl}
                    </a>
                  </td>
                  <td>
                    <a href={url.shortUrl} target="_blank" rel="noopener noreferrer">
                      {url.shortUrl}
                    </a>
                  </td>
                  <td>{url.clicks}</td>
                  <td>{url.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;