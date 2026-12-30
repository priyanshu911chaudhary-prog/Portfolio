import type { FeaturedProject } from './site'

type BuildNote = {
  revision: string
  source: string
  test: string
  topic: string
  title: string
  challenge: string
  decision: string
  sourceLabel: string
  tasks: [string, string]
  options: [string, string]
  results: [string, string]
}

// Pin both links to the same revision so the diagram and test stay in sync.
export const buildNotes: Record<FeaturedProject['id'], BuildNote> = {
  prism: {
    revision: '90758d7cd5480e4bcc5ed9bb443dc4fdd12f6e21',
    source: 'src/lib/queue/outbox.ts#L3',
    test: 'tests/rabbit-worker.test.ts#L137-L176',
    topic: 'Queue reliability',
    title: 'Two deliveries. One review.',
    challenge: 'What if RabbitMQ accepts a review job, but the relay crashes before PostgreSQL records the delivery?',
    decision: 'I keep pending jobs in a database outbox. The relay can safely retry because the worker handles duplicate messages for the same review.',
    sourceLabel: 'Outbox',
    tasks: ['One delivery', 'Retry delivery'],
    options: ['Normal run', 'Relay crash'],
    results: [
      'RabbitMQ confirms the message. The relay marks the job as sent.',
      'The relay sends the job again. The integration test checks that two messages produce just one review.',
    ],
  },
  archon: {
    revision: '54321ba5bc98a3ebbb56f122eefdb3f7b1f05719',
    source: 'packages/db/src/blast-radius.ts',
    test: 'packages/db/src/blast-radius.integration.test.ts#L856-L914',
    topic: 'Dependency analysis',
    title: 'What breaks if I change this?',
    challenge: 'A file can import dozens of functions. Flagging the whole file for a single change makes the real dependencies hard to spot.',
    decision: 'I trace calls backward from the changed function. A depth limit lets you inspect immediate callers first, then widen the search.',
    sourceLabel: 'Core.run',
    tasks: ['Direct callers', 'Indirect callers'],
    options: ['1 hop', '2 hops'],
    results: [
      'On this branch of the test graph, useCore calls Core.run directly. The search stops there.',
      'One step further reveals bridgeFn and localAfter. Both call useCore, so the change could reach them indirectly.',
    ],
  },
  'fit-pro': {
    revision: '40110cba7f98080fb5024ea6f4f5275996cdf566',
    source: 'src/lib/ai/coach.ts#L43-L48',
    test: 'tests/unit/coach-workflow.test.ts#L47-L63',
    topic: 'AI tool selection',
    title: 'Which logs should the coach read?',
    challenge: '“How long was my last workout?” needs a training record. A meal log adds nothing, and the model can fail to select a tool.',
    decision: 'I added a keyword fallback for explicit journal questions. It looks for a time reference and a topic before choosing a read-only tool.',
    sourceLabel: 'Question',
    tasks: ['Model picks tool', 'Keyword fallback'],
    options: ['AI selection', 'Selector fails'],
    results: [
      'The model requests recent workouts. The coach gets workout titles and durations, with meal records left out.',
      'The words “last” and “workout” select the same tool. The test checks that the answer request includes the workout and excludes the meal.',
    ],
  },
}
