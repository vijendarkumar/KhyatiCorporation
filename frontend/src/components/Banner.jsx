import React from 'react'

const Banner = () => {
  return (
     <div className="relative h-[80vh] flex items-center justify-center">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Our Website
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          We provide the best services to grow your business online with modern design and development.
        </p>
      </div>

    </div>
  )
}

export default Banner