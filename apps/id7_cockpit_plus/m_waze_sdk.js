'use strict';
// Use the original head-unit donor SDK in production. The bench injects
// its fixture explicitly; never install or bundle a substitute SDK.
function resolve(injected, load) {
    const builders = injected === undefined
        ? (load || require)('oap-sdk/src/someip/someipBuilders')
        : injected;
    if (!builders || typeof builders.buildTypedProxy !== 'function')
        throw new Error('BMW SessionManager typed SDK unavailable');
    return builders;
}
module.exports = {resolve};
