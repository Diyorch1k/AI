require('dotenv').config()
const express = require('express')
const cors = require('cors')
const axios = require('axios')

const app = express()
app.use(cors())
app.use(express.json())

// Frontend yo'naltirishi uchun: POST /api/ai
app.post('/api/ai', async (req, res) => {
    const { prompt, lessonId, level } = req.body
    // Demo: qaytarish shunchaki echo va simple hint
    try {
        // Agar OpenAI ga biriktirmoqchi bo'lsangiz, shu yerda axios orqali OpenAI endpointiga yuboring
        // misol (komment):
        /*
        const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
          model: 'gpt-4o', messages: [{role:'user', content:prompt}]
        }, { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } })
        const reply = resp.data.choices[0].message.content
        */

        // Hozircha mock:
        const reply = `AI (mock) — Siz aytdingiz: "${prompt}". Tavsiya: repeat after me: "${prompt}"`

        res.json({ reply })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'AI server error' })
    }
})

app.listen(4000, () => console.log('Server listening on port 4000'))
