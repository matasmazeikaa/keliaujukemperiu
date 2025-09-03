import { createOperationsGenerator } from '#image';
import { joinURL } from 'ufo';

export const getImage = (
	src: any,
	{
		modifiers,
		baseURL = 'http://localhost:1337/uploads',
	} = {} as any,
) => {
	const operationsGenerator = createOperationsGenerator({
		keyMap: {
			width: 'width',
			height: 'height',
			resize: 'resize',
			fit: 'fit',
			position: 'positon',
			trim: 'trim',
			format: 'format',
			quality: 'quality',
			rotate: 'rotate',
			enlarge: 'enlarge',
			flip: 'flip',
			flop: 'flop',
			sharpen: 'sharpen',
			median: 'median',
			gamma: 'gamma',
			negate: 'negate',
			normalize: 'normalize',
			threshold: 'threshold',
			grayscale: 'grayscale',
			animated: 'animated',
		},
		joinWith: ',',
		formatter: (key: string, value: string) => `${key}_${value}`,
	});

	const operations = operationsGenerator(modifiers as any);

	return {
		url: joinURL(baseURL, operations, src),
	};
};
