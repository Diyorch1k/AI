import React from 'react'
import { Link } from 'react-router-dom'

export default function LessonCard({ lesson }) {
    return (
        <div className="lesson-card">
            <h4>{lesson.title}</h4>
            <p>Level: {lesson.level}</p>
            <p>{lesson.script}</p>
            <Link to={`/lesson/${lesson.id}`}>Open Lesson</Link>
        </div>
    )
}
