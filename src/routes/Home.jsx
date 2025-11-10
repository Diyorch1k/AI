import React from 'react'
import lessons from '../data/lessons.json'
import LessonCard from '../components/LessonCard'

export default function Home() {
    return (
        <div>
            <h2>Lessons</h2>
            <div className="lessons-grid">
                {lessons.map(l => <LessonCard key={l.id} lesson={l} />)}
            </div>
        </div>
    )
}
