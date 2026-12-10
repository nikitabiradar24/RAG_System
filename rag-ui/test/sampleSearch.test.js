import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findSampleAnswer, suggestedQuestions } from '../src/sampleSearch.js'

const answerable = [
  [suggestedQuestions[0], 1, '14 days'],
  [suggestedQuestions[1], 2, '15 minutes'],
  [suggestedQuestions[2], 3, 'confirmation email'],
  ['What time do bookings open?', 1, '9 a.m.'],
  ['How long does a session last?', 1, 'two hours'],
  ['Do I need an active library card to reserve a room?', 1, 'active Harbor Library card'],
  ['How much does it cost to reserve a room?', 1, 'free'],
  ['Where do I check in?', 2, 'front desk'],
  ['How many people fit in a standard study room?', 2, 'four people'],
  ['Does the group study room have an HDMI display?', 2, 'HDMI display'],
  ['How much notice should I give to cancel?', 3, 'one hour'],
  ['Which entrance has step-free access?', 3, 'east entrance'],
  ['Where should I eat lunch?', 3, 'lobby seating area'],
]

for (const [query, page, expected] of answerable) {
  test(query, () => {
    const answer = findSampleAnswer(query)
    assert.equal(answer?.page, page)
    assert.ok(answer?.text.includes(expected))
  })
}

for (const query of [
  'Does the library offer free parking?',
  'What is the Wi-Fi password?',
  'What number can I call to cancel?',
  'Can I book on Christmas Day?',
  'Can I reserve a projector?',
]) {
  test(`Declines: ${query}`, () => assert.equal(findSampleAnswer(query), null))
}
