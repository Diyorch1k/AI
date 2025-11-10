import axios from 'axios'

// Frontend -> simple API wrapper, server.muhim: implement /api/ai on server
export const aiRequest = async (payload) => {
    // payload: { prompt, level, history }
    const res = await axios.post('/api/ai', payload)
    return res.data
}

// For demo: evaluate pronunciation scoring (mock)
export const evaluatePronunciation = async ({ text, audioBase64 }) => {
    // In production send audio to a backend endpoint which evaluates
    // Here return mock score
    return { score: Math.round(Math.random() * 40 + 60) } // 60-100
}
