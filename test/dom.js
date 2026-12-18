// The HTML parser the page has and Node has not: jsdom's DOMParser and Node as globals, what text.sanitize
// (Net48 services/utils.js, the port's platform/controls.ts) needs. Nothing else of a document: a script that
// reaches for more still fails here, not passes by accident.

'use strict';

const { JSDOM } = require('jsdom');

function installHtmlParser() {
	const { window } = new JSDOM('');
	globalThis.DOMParser = window.DOMParser;
	globalThis.Node = window.Node;
}

module.exports = { installHtmlParser };
