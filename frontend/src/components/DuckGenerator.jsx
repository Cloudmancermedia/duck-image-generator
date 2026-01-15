import React, { useState } from 'react'
import PromptInput from './PromptInput'
import { quackFetch } from '../api/duck-generator-api'

/**
 * DuckGenerator Component
 * Complete implementation with duck-themed error handling
 */
function DuckGenerator() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedDuck, setGeneratedDuck] = useState(null)
  const [error, setError] = useState(null)

  const handleGenerate = async () => {
    // Validate prompt is not empty
    if (!prompt.trim()) {
      setError("Quack quack! Please describe a duck!")
      return
    }

    // Validate prompt contains "duck"
    if (!prompt.toLowerCase().includes('duck')) {
      setError("That doesn't sound like a duck! Please include 'duck' in your description.")
      return
    }

    // Clear previous state
    setError(null)
    setGeneratedDuck(null)
    setLoading(true)

    try {
      // Call the duck generation API
      const data = await quackFetch(prompt)
      
      if (data.success) {
        setGeneratedDuck(data)
      } else {
        setError(data.error || "Oops! That duck didn't hatch properly. Try again?")
      }
    } catch (err) {
      setError(err.message || "Quack! Something went wrong...")
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateAnother = () => {
    setPrompt('')
    setGeneratedDuck(null)
    setError(null)
  }

  return (
    <div className="generator-container">
      <PromptInput
        value={prompt}
        onChange={setPrompt}
        onSubmit={handleGenerate}
        disabled={loading}
      />
      
      <button 
        className="button-primary"
        onClick={handleGenerate}
        disabled={loading || !prompt.trim()}
      >
        {loading ? 'Hatching...' : 'Generate Duck'}
      </button>
      
      {/* Loading state */}
      {loading && (
        <div className="loading-state">
          <div className="duck-emoji">🦆</div>
          <p>Hatching your duck...</p>
        </div>
      )}
      
      {/* Error display */}
      {error && (
        <div className="error-message">
          <p>❌ {error}</p>
        </div>
      )}
      
      {/* Generated duck display */}
      {generatedDuck && !loading && (
        <div className="duck-result">
          <div className="success-message">
            <p>✅ {generatedDuck.message}</p>
            {generatedDuck.is_fallback && (
              <p className="fallback-note">🎨 (Pre-generated duck)</p>
            )}
          </div>
          <img 
            src={generatedDuck.image} 
            alt={prompt}
            className="duck-image"
          />
          <button 
            className="button-secondary"
            onClick={handleGenerateAnother}
          >
            Generate Another Duck 🦆
          </button>
        </div>
      )}
    </div>
  )
}

export default DuckGenerator
