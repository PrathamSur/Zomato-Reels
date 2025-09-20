import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const Profile = () => {
  const { id } = useParams()
  const [videos, setVideos] = useState([])
  const [profile, setProfile] = useState({
    name: 'Business Name',
    address: '123 Main Street, City',
    customersServed: 0,
    totalMeals: 0,
    avatarUrl: ''
  })

  // Fetch profile details
  useEffect(() => {
    axios.get(`http://localhost:3000/api/foodpartner/${id}`, { withCredentials: true })
      .then((res) => setProfile(res.data?.foodPartner || {}))
      .catch(() => setProfile({}))
  }, [id])

  // Fetch videos for this partner
  useEffect(() => {
    axios.get(`http://localhost:3000/api/food/partner/${id}`, { withCredentials: true })
      .then((res) => setVideos(res.data?.foodItems || []))
      .catch(() => setVideos([]))
  }, [id])

  const displayNumber = (n) => {
    if (n >= 1000) return `${Math.round(n / 1000)}K`
    return `${n}`
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white">
      <div className="mx-auto max-w-md sm:max-w-2xl md:max-w-4xl px-4 py-6">
        {/* Header Card */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 border border-white/10 p-4 sm:p-6 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full bg-slate-600 ring-2 ring-white/10">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt="avatar" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xl font-semibold text-white/80">
                  {profile.name?.[0] || 'B'}
                </div>
              )}
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-900/60 border border-white/10 px-4 py-3">
                <div className="text-xs uppercase tracking-wide text-white/60">Business name</div>
                <div className="text-base sm:text-lg font-semibold">{profile.name}</div>
              </div>
              <div className="rounded-xl bg-slate-900/60 border border-white/10 px-4 py-3">
                <div className="text-xs uppercase tracking-wide text-white/60">Address</div>
                <div className="text-sm sm:text-base">{profile.address}</div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-center">
              <div className="text-xs uppercase tracking-wide text-white/60">Total meals</div>
              <div className="mt-2 text-xl font-bold">{profile.totalMeals || 0}</div>
            </div>
            <div className="rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-center">
              <div className="text-xs uppercase tracking-wide text-white/60">Customers served</div>
              <div className="mt-2 text-xl font-bold">{displayNumber(profile.customersServed || 0)}</div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
          {videos.length === 0 && (
            <div className="col-span-3 text-center text-white/60 py-10">No videos yet</div>
          )}
          {videos.map((item, idx) => (
            <div key={item._id ?? idx} className="aspect-[9/16] overflow-hidden rounded-xl bg-slate-800 border border-white/10">
              {item.thumbnail ? (
                <img src={item.thumbnail} alt="video" className="h-full w-full object-cover" />
              ) : (
                <video
                  src={item.video}
                  className="h-full w-full object-cover"
                  muted
                  playsInline
                  loop
                  autoPlay
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile
