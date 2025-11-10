import React, { useState } from 'react'
import SpeechMic from './SpeechMic'
import SpeechOutput from './SpeechOutput'
import { evaluatePronunciation } from '../services/api'

export default function SpeakingPanel({ script }) {
    const [transcript, setTranscript] = useState('')
    const [score, setScore] = useState(null)
    const [aiFeedback, setAiFeedback] = useState('')

    const onTranscript = async (text) => {
        setTranscript(text)
        // send for pronunciation evaluation (mock/demo)
        const res = await evaluatePronunciation({ text })
        setScore(res.score)
        // simple feedback
        setAiFeedback(
            res.score > 85 ? 'Great — pronunciation is clear!' :
                res.score > 70 ? 'Good — try to slow down and stress vowels.' :
                    'Needs improvement — listen and repeat each word slowly.'
        )
    }

    return (
        <div className="speaking-panel">
            <h3>Practice: {script}</h3>
            <SpeechMic onTranscript={onTranscript} />
            <div className="transcript">You: {transcript}</div>
            {score !== null && <div className="score">Pronunciation score: {score}</div>}
            <div className="feedback">{aiFeedback}</div>
            <SpeechOutput text={aiFeedback} />
        </div>
    )
}
