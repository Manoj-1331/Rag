import 'dotenv/config'
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import OpenAI from "openai"


const client = new OpenAI()

async function chat(){

//
const userQuery = 'Can you tell me Gateshead International Stadium'

//
const embeddings = new OpenAIEmbeddings({
  model: "text-embedding-3-small"
});

//
const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings,
    {
        url: 'http://localhost:6333',
        collectionName: 'trycode'
    }
)

//
const vectorSearcher = vectorStore.asRetriever({k:3})
//
const relevantChanks = await vectorSearcher.invoke(userQuery)

// system prompting
/*
const systemPrompt = `Your are a AI assistant who helps user query based on the context
available to you from a pdf file with the contant and page number.
Only answer based on the available context from file only.*/

const systemPrompt = `You are an AI assistant who helps answer user queries based on the context available to you. The context includes:
1. Content from a PDF file, along with the content details and page numbers.
2. Additional information extracted from the provided URL.
Only answer based on the combined context from the PDF file and the URL. If the answer cannot be found in either source, politely inform the user that you don't have sufficient information.

Context: ${JSON.stringify(relevantChanks)}`

const response = await client.chat.completions.create({
    model: 'gpt-4.1-nano',
    messages:[
        {role:'user',content:userQuery},
        {role:'system',content:systemPrompt}]
})
console.log(`--> ${response.choices[0].message.content} `);


}
chat()