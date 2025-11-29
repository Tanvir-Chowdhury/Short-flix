import React, { useState } from 'react'

const SearchBar = ({ onSearch, onTagFilter }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState('')

  const popularTags = [
    'all',
    'animation',
    'action',
    'adventure',
    'comedy',
    'drama',
    'sports',
    'scifi',
  ]

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    setSelectedTag('') // Clear tag filter when searching
    onSearch(value)
  }

  const handleTagClick = (tag) => {
    setSearchTerm('') // Clear search when filtering by tag
    
    if (tag === 'all' || tag === selectedTag) {
      setSelectedTag('')
      onTagFilter('')
    } else {
      setSelectedTag(tag)
      onTagFilter(tag)
    }
  }

  return (
    <div className="space-y-5">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search for your next favorite video..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-12 pr-12 py-4 bg-gray-800/50 backdrop-blur-sm text-white rounded-xl border-2 border-gray-700/50 focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-600/20 transition-all placeholder:text-gray-500 shadow-lg"
        />
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm('')
              onSearch('')
            }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white hover:bg-gray-700 w-8 h-8 rounded-full flex items-center justify-center transition-all"
          >
            ✕
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <span className="text-gray-400 text-sm font-semibold self-center mr-1 uppercase tracking-wide">Categories:</span>
        {popularTags.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all transform hover:scale-105 active:scale-95 ${
              selectedTag === tag
                ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-lg shadow-red-600/50 ring-2 ring-red-400/50'
                : 'bg-gray-800/70 backdrop-blur-sm text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700/50'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar
