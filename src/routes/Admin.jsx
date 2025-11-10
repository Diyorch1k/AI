import React from 'react'
import lessons from '../data/lessons.json'

export default function Admin() {
    return (
        <div>
            <h2>Admin Panel</h2>
            <section>
                <h3>Lessons (editable in data/lessons.json)</h3>
                <ul>
                    {lessons.map(l => (
                        <li key={l.id}>{l.title} — {l.level}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h3>Stats (placeholder)</h3>
                <p>API calls, active users, payments will be here.</p>
            </section>
        </div>
    )
}
