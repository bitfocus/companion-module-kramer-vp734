import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getActions } from '../src/actions.js'

test('actions send the commands from the manual', () => {
	const sent = []
	const actions = getActions({ device: { send: (command) => sent.push(command) } })
	actions.menu.callback({ options: {} })
	actions.switch_input.callback({ options: { input: '2' } })
	actions.custom.callback({ options: { custom: ' Y 0 7 1 ' } })
	assert.deepEqual(sent, ['Y 0 0', 'Y 0 30 2', 'Y 0 7 1'])
})
