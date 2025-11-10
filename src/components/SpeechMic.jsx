import React, { useState } from 'react'
import { useSpeech } from '../hooks/useSpeech'

export default function SpeechMic({ onTranscript }) {
    const [listening, setListening] = useState(false)
    const { start, stop } = useSpeech({ onResult: (t) => onTranscript(t) })

    const toggle = () => {
        if (!listening) {
            start()
            setListening(true)
        } else {
            stop()
            setListening(false)
        }
    }

    return (
        <button onClick={toggle} className="mic-btn">
            {listening ? 'Stop' : 'Speak'}
        </button>
    )
}
