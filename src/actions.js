const OFF_ON = [
	{ id: '0', label: 'Off' },
	{ id: '1', label: 'On' },
]
const INPUTS = [
	{ id: '0', label: 'Input 1' },
	{ id: '1', label: 'Input 2' },
	{ id: '2', label: 'HDMI 1' },
	{ id: '3', label: 'HDMI 2' },
	{ id: '4', label: 'HDMI 3' },
	{ id: '5', label: 'HDMI 4' },
	{ id: '6', label: 'DP 1' },
]
const SOURCE_TYPES = [
	{ id: '0', label: 'VGA' },
	{ id: '1', label: 'Component' },
	{ id: '2', label: 'YC' },
	{ id: '3', label: 'Video' },
]

export function getActions(instance) {
	const key = (name, code) => ({ name, options: [], callback: () => instance.device?.send(`Y 0 ${code}`) })
	const choose = (name, code, id, label, choices) => ({
		name,
		options: [{ type: 'dropdown', id, label, default: choices[0].id, choices }],
		callback: ({ options }) => instance.device?.send(`Y 0 ${code} ${options[id]}`),
	})
	return {
		menu: key('Menu', 0),
		top: key('Top', 1),
		down: key('Down', 2),
		left: key('Left', 3),
		right: key('Right', 4),
		enter: key('Enter', 5),
		switch_input: choose('Switch input', 30, 'input', 'Input', INPUTS),
		source_type_input1: choose('Source type input 1', 32, 'scrType', 'Type', SOURCE_TYPES),
		source_type_input2: choose('Source type input 2', 33, 'scrType', 'Type', SOURCE_TYPES),
		blank: choose('Blank Output', 8, 'blankId', 'Blank on/off', OFF_ON),
		freeze: choose('Freeze Output', 9, 'frzId', 'Freeze on/off', OFF_ON),
		mute: choose('Mute', 11, 'muteId', 'Mute on/off', OFF_ON),
		autoswitch: choose('Auto switch input source', 31, 'autoswitchId', 'Autoswitch on/off', OFF_ON),
		custom: {
			name: 'Custom command',
			options: [{ type: 'textinput', id: 'custom', label: 'Command', default: '', useVariables: true }],
			callback: ({ options }) => {
				const command = options.custom.trim()
				if (command) instance.device?.send(command)
			},
		},
	}
}
