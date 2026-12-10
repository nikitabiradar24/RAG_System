import { useState } from 'react'
import { findSampleAnswer, sampleTitle, suggestedQuestions } from './sampleSearch'
import './SampleDemo.css'

const samplePdf = import.meta.env.BASE_URL + 'sample/harbor-library-room-booking-guide.pdf'

export default function SampleDemo() {
  const [question, setQuestion] = useState('')
  const [result, setResult] = useState(null)

  function ask(value) {
    const query = value.trim()
    if (!query) return
    setQuestion(value)
    setResult({ query, answer: findSampleAnswer(query) })
  }

  return (
    <div className="sample-demo">
      <header className="demo-header">
        <span className="demo-brand">RAG / System</span>
        <a href="https://github.com/nikitabiradar24/RAG_System">View on GitHub ↗</a>
      </header>
      <main className="demo-main">
        <div className="demo-intro">
          <h1>Ask a PDF.<br /><em>See the source.</em></h1>
          <p>Explore the sample library guide. Each answer links directly to the page it came from.</p>
        </div>
        <div className="demo-workspace">
          <aside className="demo-card demo-document" aria-labelledby="sample-document-heading">
            <div className="demo-paper" aria-hidden="true"><span>HARBOR<br />LIBRARY</span><i /><i /><i /></div>
            <h2 id="sample-document-heading">Sample document</h2>
            <p>{sampleTitle}</p>
            <span className="demo-meta">PDF · 3 pages</span>
            <a href={samplePdf} target="_blank" rel="noreferrer">Open sample PDF ↗</a>
          </aside>
          <section className="demo-card demo-question" aria-labelledby="question-heading">
            <h2 id="question-heading">Ask a question</h2>
            <form onSubmit={(event) => { event.preventDefault(); ask(question) }}>
              <input
                aria-label="Question about the sample PDF"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask about the booking guide…"
                maxLength={300}
              />
              <button className="demo-submit" type="submit" disabled={!question.trim()}>
                Ask <span aria-hidden="true">↗</span>
              </button>
            </form>
            <div className="demo-suggestions" aria-label="Suggested questions">
              {suggestedQuestions.map((suggestion) => (
                <button type="button" key={suggestion} onClick={() => ask(suggestion)}>{suggestion}</button>
              ))}
            </div>
            <div className="demo-result" aria-live="polite" aria-atomic="true">
              {result && (
                <>
                  <p className="demo-query">{result.query}</p>
                  {result.answer ? (
                    <>
                      <h3>{result.answer.heading}</h3>
                      <blockquote>{result.answer.text}</blockquote>
                      <a href={samplePdf + '#page=' + result.answer.page} target="_blank" rel="noreferrer">
                        View source · Page {result.answer.page} ↗
                      </a>
                    </>
                  ) : <p>I couldn’t find a passage that answers this question. Try asking about one topic in the guide.</p>}
                </>
              )}
            </div>
          </section>
        </div>
      </main>
      <footer className="demo-footer">Sample PDF search · Answers are excerpts from the guide</footer>
    </div>
  )
}
