import React, { useEffect, useRef,useState} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const Home = () => {
  const videoRefs = useRef([])
  const [videos,setVideos]=useState([])

  const getPartnerId = (item) => {
    if (!item) return undefined
    return (
      item.foodPartnerId ||
      item.partnerId ||
      item.ownerId ||
      item.foodPartner?._id ||
      item.foodPartner?.id ||
      item.createdBy?._id ||
      item.createdBy?.id
    )
  }


  useEffect(() => {
    const elements = videoRefs.current.filter(Boolean)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (!(video instanceof HTMLVideoElement)) return
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            // Ensure autoplay works on mobile by keeping it muted and inline
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: [0, 0.25, 0.6, 0.75, 1] }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    axios.get("http://localhost:3000/api/food/", { withCredentials: true })
      .then((response) => setVideos(response.data.foodItems || []))
      .catch((err) => {
        console.error("Error fetching videos:", err);
        setVideos([]);
      });
  }, []);

  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-black">
      {videos.map((item, index) => (
        <section key={item.id ?? index} className="relative h-screen w-full snap-start">        
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={item.src || item.videoUrl || item.video}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
            <div className="max-w-xl text-white">
              <p className="text-base sm:text-lg md:text-xl font-medium drop-shadow">
                {item.description || item.title || item.name}
              </p>
              <div className="mt-4">
                <Link
                  to={getPartnerId(item) ? `/profile/${getPartnerId(item)}` : '#'}
                  className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition focus:outline-none focus:ring-2 ${getPartnerId(item) ? 'bg-red-500 shadow-red-500/30 hover:bg-red-600 focus:ring-red-400' : 'bg-gray-600 cursor-not-allowed opacity-70'}`}
                  aria-disabled={!getPartnerId(item)}
                >
                  Visit Store
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

export default Home