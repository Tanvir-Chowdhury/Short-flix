import React, { useState, useEffect } from 'react'
import './App.css'
import VideoGrid from './components/VideoGrid'
import VideoPlayer from './components/VideoPlayer'
import SearchBar from './components/SearchBar'

function App() {
  const [filteredVideos, setFilteredVideos] = useState([])
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const getLikedVideos = () => {
    const liked = localStorage.getItem('likedVideos')
    return liked ? JSON.parse(liked) : []
  }

  const saveLikedVideos = (likedIds) => {
    localStorage.setItem('likedVideos', JSON.stringify(likedIds))
  }

  const fetchVideos = async (searchTerm = '', tag = '') => {
    setLoading(true)
    setError(null)
    
    try {
      let url = '/api/shorts'
      const params = new URLSearchParams()
      
      if (searchTerm) params.append('search', searchTerm)
      if (tag) params.append('tag', tag)
      
      if (params.toString()) url += `?${params.toString()}`
      
      const response = await fetch(url)
      
      if (!response.ok) {
        throw new Error('Failed to fetch videos')
      }
      
      const data = await response.json()
      const likedIds = getLikedVideos()
      const videosWithLikes = data.map(video => ({
        ...video,
        isLiked: likedIds.includes(video.id)
      }))
      setFilteredVideos(videosWithLikes)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching videos:', err)
    } finally {
      setLoading(false)
    }
  }

  // Initial fetch
  useEffect(() => {
    fetchVideos()
  }, [])

  // Handle search
  const handleSearch = (searchTerm) => {
    fetchVideos(searchTerm)
  }

  // Handle tag filter
  const handleTagFilter = (tag) => {
    fetchVideos('', tag)
  }

  // Handle video selection
  const handleVideoSelect = (video) => {
    setSelectedVideo(video)
  }

  // Handle closing player
  const handleClosePlayer = () => {
    setSelectedVideo(null)
  }

  // Handle like toggle
  const handleLikeToggle = (videoId) => {
    const likedIds = getLikedVideos()
    const isCurrentlyLiked = likedIds.includes(videoId)
    
    let updatedLikedIds
    if (isCurrentlyLiked) {
      updatedLikedIds = likedIds.filter(id => id !== videoId)
    } else {
      updatedLikedIds = [...likedIds, videoId]
    }
    
    saveLikedVideos(updatedLikedIds)
    
    setFilteredVideos(prevVideos =>
      prevVideos.map(video =>
        video.id === videoId ? { ...video, isLiked: !isCurrentlyLiked } : video
      )
    )
    
    if (selectedVideo && selectedVideo.id === videoId) {
      setSelectedVideo({ ...selectedVideo, isLiked: !isCurrentlyLiked })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      <header className="bg-black/80 backdrop-blur-md shadow-2xl sticky top-0 z-10 border-b border-red-900/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/50">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-500 via-red-600 to-pink-600 bg-clip-text text-transparent">
              Short-flix
            </h1>
          </div>
          <SearchBar onSearch={handleSearch} onTagFilter={handleTagFilter} />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {loading && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white text-xl font-medium animate-pulse">Loading amazing videos...</p>
          </div>
        )}
        
        {error && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-red-400 text-xl font-medium">Error: {error}</p>
          </div>
        )}
        
        {!loading && !error && filteredVideos.length === 0 && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <div className="w-20 h-20 bg-gray-800/50 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-gray-400 text-xl font-medium">No videos found. Try a different search.</p>
          </div>
        )}
        
        {!loading && !error && filteredVideos.length > 0 && (
          <VideoGrid
            videos={filteredVideos}
            onVideoSelect={handleVideoSelect}
          />
        )}
      </main>

      {selectedVideo && (
        <VideoPlayer
          video={selectedVideo}
          onClose={handleClosePlayer}
          onLikeToggle={handleLikeToggle}
        />
      )}
    </div>
  )
}

export default App
