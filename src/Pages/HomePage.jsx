import React, { useEffect, useState } from 'react'
import NewsItem from '../Components/NewsItem'
import { useSearchParams } from 'react-router-dom'

import InfiniteScroll from 'react-infinite-scroll-component'

export default function HomePage() {
  let [q, setQ] = useState("All")
  let [language, setLanguage] = useState("hi")
  let [searchParams] = useSearchParams()

  let [articles, setArticles] = useState([])
  let [totalResults, setTotalResults] = useState(0)

  let [page, setPage] = useState(1)

  async function getAPIData(q, language) {
    let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&language=${language}&pageSize=24&page=1&sortBy=publishedAt&apiKey=1a7bab7d6ef14382a353106d698ecf32`)
    response = await response.json()
    console.log(response)
    if (response.status === "ok") {
      setArticles(response.articles)
      setTotalResults(response.totalResults)
    }

  }

  async function fetchMore() {
    setPage(page + 1)
    let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&language=${language}&pageSize=24&page=${page}&sortBy=publishedAt&apiKey=1a7bab7d6ef14382a353106d698ecf32`)
    response = await response.json()
    console.log(response)
    if (response.status === "ok") {
      setArticles(articles.concat(response.articles))
    }

  }

  useEffect(() => {
    (() => {
      let q = searchParams.get("q") ?? "All"
      let language = searchParams.get("language") ?? "hi"
      setQ(q)
      setLanguage(language)
      getAPIData(q, language)
    })()
  }, [searchParams])
  return (
    <div className='container-fluid my-3'>
      <h3 className='bg-secondary p-2 test-light text-center'> News Articles Related to {q}</h3>
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMore}
        hasMore={articles.length < totalResults}
        loader={<p>Loading...</p>}
        endMessage={<p style={{ textAlign: 'center' }}>All items loaded.</p>}>
        <div className="row">
          {articles.map((item, index) => {
            return <div className='col-xl-2 col-3 col-md-4 col-sm-6' key={index}>
              <NewsItem
                source={item.source?.name ?? ""}
                title={item.title}
                description={item.description}
                pic={item.urlToImage}
                date={item.publishedAt}
                url={item.url}
              />
            </div>
          })}
        </div>
      </InfiniteScroll>
    </div>
  )
}
