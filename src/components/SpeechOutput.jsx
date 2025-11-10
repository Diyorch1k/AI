import React from 'react'
import { useSpeech } from '../hooks/useSpeech'

export default function SpeechOutput({ text, lang='en-US' }) {
  const { speak } = useSpeech()
  return (
    <div className="speech-output">
      <p>{text}</p>
      <button onClick={() => speak(text, lang)}>Play Answer</button>
    </div>
  )
}
