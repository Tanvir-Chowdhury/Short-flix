import React, { useEffect, useRef } from 'react'

const VideoPlayer = ({ video, onClose, onLikeToggle }) => {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play()
    }

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const handleLikeClick = () => {
    onLikeToggle(video.id)
  }

  return (
    <div
      className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-800/50 animate-slideUp">
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md border-b border-gray-800/50 p-5 flex justify-between items-center z-10">
          <h2 className="text-white text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text">{video.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-red-600/20 hover:border hover:border-red-600/50 transition-all transform hover:rotate-90 duration-300"
          >
            X
          </button>
        </div>

        <div className="relative bg-black aspect-video shadow-inner">
          <video
            ref={videoRef}
            className="w-full h-full"
            controls
            autoPlay
          >
            <source src={video.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLikeClick}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg ${
                video.isLiked
                  ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white hover:from-red-700 hover:to-pink-700 shadow-red-600/50 ring-2 ring-red-400/30'
                  : 'bg-gray-800/80 backdrop-blur-sm text-gray-300 hover:bg-gray-700 hover:text-white border-2 border-gray-700/50 hover:border-red-600/50'
              }`}
            >
              <svg
                className={`w-7 h-7 transition-transform ${
                  video.isLiked ? 'fill-current animate-heartbeat' : 'stroke-current fill-none'
                }`}
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span>{video.isLiked ? 'Liked' : 'Add to Favorites'}</span>
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {video.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 px-5 py-2.5 rounded-xl text-sm font-semibold border border-gray-700/50 hover:border-red-600/50 hover:scale-105 transition-all cursor-default shadow-md"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-800/50">
            <div className="flex justify-between items-center p-3 bg-gray-800/30 rounded-lg">
              <span className="text-gray-400 text-sm font-medium">Video ID:</span>
              <span className="text-white font-mono bg-gray-900/50 px-3 py-1 rounded-md text-sm">{video.id}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoPlayer
