import React from 'react'

const VideoCard = ({ video, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-600/20 border border-gray-800/50 hover:border-red-600/50"
    >
      <div className="relative aspect-video bg-gray-800">
        <video
          className="w-full h-full object-cover"
          muted
          preload="metadata"
          onMouseEnter={(e) => e.target.play()}
          onMouseLeave={(e) => {
            e.target.pause()
            e.target.currentTime = 0
          }}
        >
          <source src={video.videoUrl} type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="w-15 h-15 bg-gradient-to-br from-red-600 to-pink-600 rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-2xl shadow-red-600/60">
            <svg
              className="w-8 h-8 text-white ml-1 drop-shadow-lg items-center justify-center"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {video.isLiked && (
          <div className="absolute top-3 right-3 bg-gradient-to-br from-red-500 to-pink-600 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg shadow-red-600/60 animate-pulse flex items-center gap-1">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Liked
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-white font-bold text-base truncate group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-400 group-hover:to-pink-500 group-hover:bg-clip-text transition-all duration-300 mb-3">
          {video.title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {video.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-gray-800/80 text-gray-300 px-3 py-1 rounded-full border border-gray-700/50 group-hover:border-red-600/30 transition-colors"
            >
              {tag}
            </span>
          ))}
          {video.tags.length > 2 && (
            <span className="text-xs text-gray-400 px-2 py-1 font-semibold">
              +{video.tags.length - 2} more
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default VideoCard
