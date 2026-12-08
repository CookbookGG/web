import { once } from '$lib/utils/functions/once';
import { createGlossaryProcessor } from './glossaryProcessor';
import { createDefinitionProcessor, createTooltipProcessor } from './inlineProcessor';

const blockProcessor = once(createGlossaryProcessor);
const definitionProcessor = once(createDefinitionProcessor);
const tooltipProcessor = once(createTooltipProcessor);

export const renderGlossaryMarkdown = async (md: string): Promise<string> =>
	String(await blockProcessor().process(md));

export const renderDefinition = async (md: string): Promise<string> =>
	String(await definitionProcessor().process(md));

export const renderTooltip = async (md: string): Promise<string> =>
	String(await tooltipProcessor().process(md));
