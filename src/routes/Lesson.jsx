import React from 'react'
import { useParams } from 'react-router-dom'
import lessons from '../data/lessons.json'
import AvatarChat from '../components/AvatarChat'
import SpeakingPanel from '../components/SpeakingPanel'

export default function Lesson() {
    const { id } = useParams()
    const lesson = lessons.find(l => l.id === id) || lessons[0]
    const userLevel = 'A1' // demo: in real app fetch user profile

    return (
        <div>
            <h2>{lesson.title}</h2>
            <p>Level: {lesson.level}</p>

            <div className="lesson-main">
                <AvatarChat lesson={lesson} userLevel={userLevel} />
                <SpeakingPanel script={lesson.script} />
            </div>
        </div>
    )
}
