export function createGateway(provider) {
 if(typeof provider?.generate!=='function') throw new TypeError('Invalid AI provider');
 return {generate: request=>provider.generate(request)};
}
