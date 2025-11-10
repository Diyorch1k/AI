import React, { useState } from 'react'
import SpeechMic from './SpeechMic'
import SpeechOutput from './SpeechOutput'
import { aiRequest } from '../services/api'

export default function AvatarChat({ lesson, userLevel }) {
    const [transcript, setTranscript] = useState('')
    const [aiResponse, setAiResponse] = useState('')
    const [loading, setLoading] = useState(false)

    const handleUserSpeech = async (text) => {
        setTranscript(text)
        setLoading(true)
        try {
            const payload = {
                prompt: text,
                lessonId: lesson.id,
                level: userLevel
            }
            const res = await aiRequest(payload)
            setAiResponse(res.reply || 'No reply')
        } catch (err) {
            console.error(err)
            setAiResponse('AI server error.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="avatar-chat">
            <div className="avatar-panel">
                <div className="avatar">Robot</div>
                <div className="ai-text">{loading ? '...' : aiResponse}</div>
            </div>

            <div className="user-panel">
                <SpeechMic onTranscript={handleUserSpeech} />
                <div className="transcript">You: {transcript}</div>
            </div>

            <SpeechOutput text={aiResponse} />
        </div>
    )
}
