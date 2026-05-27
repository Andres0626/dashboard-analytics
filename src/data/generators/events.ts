import { faker } from '@faker-js/faker'
import type { ActivityEvent } from '@/data/types'

faker.seed(46)

const EVENT_TYPES: ActivityEvent['type'][] = ['signup', 'upgrade', 'churn', 'payment']

export function generateEvents(count = 20): ActivityEvent[] {
  return Array.from({ length: count }, (_, i) => {
    const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)]
    const user = faker.internet.username()
    const detail = {
      signup:  `${user} signed up for Free plan`,
      upgrade: `${user} upgraded to Pro — $${faker.number.int({ min: 49, max: 299 })}/mo`,
      churn:   `${user} cancelled their subscription`,
      payment: `Payment of $${faker.number.int({ min: 49, max: 999 })} received`,
    }[type]
    return {
      id: String(i),
      type,
      user,
      detail,
      timestamp: faker.date.recent({ days: 1 }),
    }
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
}

export function generateLiveEvent(): ActivityEvent {
  const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)]
  const user = faker.internet.username()
  const detail = {
    signup:  `${user} signed up for Free plan`,
    upgrade: `${user} upgraded to Pro — $${faker.number.int({ min: 49, max: 299 })}/mo`,
    churn:   `${user} cancelled their subscription`,
    payment: `Payment of $${faker.number.int({ min: 49, max: 999 })} received`,
  }[type]
  return { id: crypto.randomUUID(), type, user, detail, timestamp: new Date() }
}
