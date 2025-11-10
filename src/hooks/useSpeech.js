import { useEffect, useRef } from 'react'

export function useSpeech({ onResult, lang = 'en-US' } = {}) {
    const recognitionRef = useRef(null)

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        if (!SpeechRecognition) {
            console.warn('SpeechRecognition not supported in this browser.')
            return
        }
        const rec = new SpeechRecognition()
        rec.lang = lang
        rec.interimResults = false
        rec.maxAlternatives = 1

        rec.onresult = (e) => {
            const text = e.results[0][0].transcript
            onResult?.(text)
        }
        rec.onerror = (e) => {
            console.error('SpeechRecognition error', e)
        }
        recognitionRef.current = rec

        return () => {
            rec.stop()
        }
    }, [onResult, lang])

    const start = () => recognitionRef.current?.start()
    const stop = () => recognitionRef.current?.stop()

    const speak = (text, langSpeak = 'en-US', rate = 1) => {
        if (!window.speechSynthesis) return
        const ut = new SpeechSynthesisUtterance(text)
        ut.lang = langSpeak
        ut.rate = rate
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(ut)
    }

    return { start, stop, speak }
}
