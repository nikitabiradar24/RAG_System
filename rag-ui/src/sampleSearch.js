import guide from './sample-guide.json' with { type: 'json' }

export const sampleTitle = guide.title
export const suggestedQuestions = [
  'How far in advance can I reserve a room?',
  'What happens if I arrive late?',
  'How do I cancel my reservation?',
]

const commonWords = new Set(`a about all am an and any are at be can could do does for get give had happens has have how i if in is it me much my of on or our please should tell than the their them there these they this to use was we were what when where which who why will with would you your`.split(' '))
const equivalents = {
  booking: 'reserve', bookings: 'reserve', book: 'reserve', reservation: 'reserve',
  reservations: 'reserve', reserved: 'reserve', lasts: 'last',
  cancellations: 'cancel', checked: 'check', checking: 'check',
  seats: 'seat', people: 'person', minutes: 'minute', hours: 'hour',
  days: 'day', rooms: 'room', drinks: 'drink', starts: 'start', floors: 'floor',
}

function words(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((word) => !commonWords.has(word))
    .map((word) => Object.hasOwn(equivalents, word) ? equivalents[word] : word)
}

const passages = guide.pages.flatMap(({ passages }, index) =>
  passages.map(({ heading, text, terms }) => ({
    heading,
    text,
    page: index + 1,
    headingWords: new Set(words(heading)),
    searchableWords: new Set(words(`${heading} ${text} ${terms}`)),
  })),
)

export function findSampleAnswer(question) {
  const query = [...new Set(words(question))]
  if (!query.length) return null

  const matches = passages
    .filter(({ searchableWords }) => query.every((word) => searchableWords.has(word)))
    .map((passage) => ({
      passage,
      score: query.filter((word) => passage.headingWords.has(word)).length,
    }))
    .sort((first, second) => second.score - first.score)

  const [best, next] = matches
  if (!best || best.score === next?.score) return null

  const { heading, text, page } = best.passage
  return { heading, text, page }
}
