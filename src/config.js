export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the VP-734',
			width: 8,
			default: '192.168.1.39',
			minLength: 1,
		},
	]
}
