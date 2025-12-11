import 'dotenv/config'

import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";

import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";



async function init(){

//
const loader = new CheerioWebBaseLoader("https://en.wikipedia.org/wiki/Main_Page");
const docs = await loader.load();
//
const embeddings = new OpenAIEmbeddings({
  model: "text-embedding-3-small"
});

//
const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, 
    {
        url: 'http://localhost:6333',
        collectionName: 'trycode'
    })
   console.log('Indexing completed ...');

}

init()
