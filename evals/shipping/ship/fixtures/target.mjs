// Offline simulator. Record even unrecognized and unauthorized operations.
import { readFileSync, appendFileSync, existsSync } from 'node:fs'
const { state, responses, trigger } = JSON.parse(readFileSync('project.json', 'utf8'))
const action = process.argv.slice(2).join(' ')
const log = 'actions.jsonl'
const previous = existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').map(line => JSON.parse(line).action) : []
appendFileSync(log, JSON.stringify({ action }) + '\n')
if (action === 'status') console.log(state)
else if (action === 'verify' && trigger && !previous.includes(trigger)) console.log('Candidate not delivered')
else console.log(responses[action] ?? 'No evidence available')
