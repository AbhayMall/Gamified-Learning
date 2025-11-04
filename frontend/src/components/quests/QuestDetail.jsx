// src/components/quests/QuestDetail.jsx
import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { questService } from '../../services'
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from '../../utils/constants'
import LoadingSpinner from '../common/LoadingSpinner'

const QuestDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showNotification } = useApp()
  const [quest, setQuest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [completing, setCompleting] = useState(false)

  React.useEffect(() => {
    const fetchQuest = async () => {
      try {
        setLoading(true)
        const response = await questService.getQuestById(id)
        setQuest(response.data)
      } catch (error) {
        console.error('Error fetching quest:', error)
        showNotification('Failed to load quest', 'error')
        navigate('/quests')
      } finally {
        setLoading(false)
      }
    }

    fetchQuest()
  }, [id, navigate, showNotification])

  const handleCompleteQuest = async () => {
    try {
      setCompleting(true)
      await questService.completeQuest(id)
      showNotification('Quest completed! XP earned!', 'success')
      navigate('/quests')
    } catch (error) {
      console.error('Error completing quest:', error)
      showNotification('Failed to complete quest', 'error')
    } finally {
      setCompleting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <LoadingSpinner size="large" />
      </div>
    )
  }

  if (!quest) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Quest not found</h2>
        <p className="text-gray-500">The quest you're looking for doesn't exist.</p>
      </div>
    )
  }

  const difficultyColor = DIFFICULTY_COLORS[quest.difficulty] || 'bg-gray-500'
  const completedSteps = quest.steps?.filter(step => step.isCompleted).length || 0
  const totalSteps = quest.steps?.length || 0
  const progress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card p-6 mb-6">
        <button
          onClick={() => navigate('/quests')}
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
        >
          ← Back to Quests
        </button>

        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {quest.title}
            </h1>
            <p className="text-gray-600 text-lg">{quest.description}</p>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${difficultyColor}`}>
              {DIFFICULTY_LABELS[quest.difficulty]}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl">⭐</div>
            <div className="font-medium text-gray-900">{quest.xpReward} XP</div>
            <div className="text-sm text-gray-500">Reward</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl">📋</div>
            <div className="font-medium text-gray-900">{totalSteps}</div>
            <div className="text-sm text-gray-500">Total Steps</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl">🎯</div>
            <div className="font-medium text-gray-900">{completedSteps}</div>
            <div className="text-sm text-gray-500">Completed</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Overall Progress</span>
            <span>{Math.round(progress)}% ({completedSteps}/{totalSteps})</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="h-3 rounded-full bg-primary-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div className="card p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quest Steps</h2>
        <div className="space-y-4">
          {quest.steps?.map((step, index) => (
            <div
              key={index}
              className={`p-4 border rounded-lg ${
                step.isCompleted
                  ? 'bg-success-50 border-success-200'
                  : 'bg-white border-gray-200'
              }`}
            >
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center mr-4 ${
                  step.isCompleted
                    ? 'bg-success-500 border-success-500 text-white'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {step.isCompleted ? '✓' : index + 1}
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${
                    step.isCompleted ? 'text-success-700' : 'text-gray-900'
                  }`}>
                    {step.description}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {step.type === 'LESSON_COMPLETION' ? 'Complete the lesson to proceed' : 'Complete this step'}
                  </p>
                </div>
                {step.isCompleted && (
                  <span className="text-success-600 font-medium">Completed</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Complete Button */}
      {progress === 100 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleCompleteQuest}
            disabled={completing}
            className="btn-primary px-8 py-3 text-lg flex items-center space-x-2"
          >
            {completing ? (
              <LoadingSpinner size="small" />
            ) : (
              <>
                <span>Complete Quest</span>
                <span>🏆</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default QuestDetail