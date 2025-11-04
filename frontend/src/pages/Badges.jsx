// src/pages/Badges.jsx
import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useApp } from '../context/AppContext'
import { badgeService } from '../services'
import BadgeList from '../components/badges/BadgeList'
import BadgeShowcase from '../components/badges/BadgeShowcase'

const Badges = () => {
  const { user } = useAuth()
  const { badges, setBadges, showNotification } = useApp()
  const [unlockedBadges, setUnlockedBadges] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        setLoading(true)
        
        const [allBadgesResponse, userBadgesResponse] = await Promise.all([
          badgeService.getAllBadges(),
          badgeService.getUserBadges()
        ])

        setBadges(allBadgesResponse.data)
        setUnlockedBadges(userBadgesResponse.data)
      } catch (error) {
        console.error('Error fetching badges:', error)
        showNotification('Failed to load badges', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchBadges()
  }, [setBadges, showNotification])

  const unlockedCount = unlockedBadges.length
  const totalCount = badges.length
  const progress = totalCount > 0 ? (unlockedCount / totalCount) * 100 : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Badges</h1>
        <p className="text-gray-600">Unlock achievements by completing challenges and reaching milestones</p>
      </div>

      {/* Progress Overview */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Your Collection</h2>
            <p className="text-gray-600">
              {unlockedCount} of {totalCount} badges unlocked
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">{Math.round(progress)}%</div>
            <div className="text-sm text-primary-600">Complete</div>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="h-3 rounded-full bg-primary-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Badge Showcase */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Badges</h3>
        <BadgeShowcase unlockedBadges={unlockedBadges} />
      </div>

      {/* All Badges */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">All Available Badges</h3>
        <BadgeList 
          badges={badges} 
          unlockedBadges={unlockedBadges}
          loading={loading}
        />
      </div>
    </div>
  )
}

export default Badges