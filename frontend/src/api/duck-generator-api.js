/**
 * Duck Generator API Client
 * Duck-themed API functions with proper error handling
 */

const API_BASE_URL = import.meta.env.VITE_AGENT_ENDPOINT || 'http://localhost:8081'

/**
 * Generate a duck image based on description
 * Duck-themed name: quackFetch
 */
export async function quackFetch(description) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/duck/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ description }),
        })

        if (!response.ok) {
            throw new Error(`Quack! Server responded with status ${response.status}`)
        }

        const data = await response.json()
        return data
    } catch (error) {
        throw new Error(`Quack! Can't reach the duck pond right now... ${error.message}`)
    }
}

/**
 * Check if the API is healthy
 * Duck-themed name: waddle
 */
export async function waddle() {
    try {
        const response = await fetch(`${API_BASE_URL}/health`)
        
        if (!response.ok) {
            throw new Error('Health check failed')
        }
        
        const data = await response.json()
        return data
    } catch (error) {
        throw new Error(`Can't waddle to the server: ${error.message}`)
    }
}
