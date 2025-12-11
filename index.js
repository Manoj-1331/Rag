import 'dotenv/config'
import OpenAI from 'openai'

const client = new OpenAI()

async function init(){
    const response = await client.chat.completions.create({
            model: 'gpt-4.1-nano',
            messages:[{role:'user',content:'hy who are you'}]
        })
    console.log(response.choices[0].message.content)
}
init()