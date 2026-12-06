// @ts-check
/** @param {import('./contract.js').LanguageProvider} provider
 * @returns {import('./contract.js').LanguageProvider} */
export function createGateway(provider) {
 if(typeof provider?.generate!=='function') throw new TypeError('Invalid AI provider');
 return {generate: request=>provider.generate(request)};
}
