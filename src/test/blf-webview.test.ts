import * as assert from 'assert';
import * as vm from 'vm';
import { getWebviewHtml, getNonce } from '../blf-webview';

// The webview JS lives inside a template literal in blf-webview.ts. An
// unescaped escape sequence there (e.g. '\n' instead of '\\n') is interpreted
// while the template is built, silently producing a script that no longer
// parses. The script is never imported as a module, so only compiling the
// generated text catches this class of bug.
suite('webview inline script', () => {
  test('generated script parses', () => {
    const html = getWebviewHtml(getNonce(), 'sample.blf');
    const match = html.match(/<script nonce="[^"]*">([\s\S]*?)<\/script>/);
    assert.ok(match, 'inline script not found in webview HTML');
    assert.doesNotThrow(
      () => new vm.Script(match[1]),
      'generated webview script has a syntax error'
    );
  });
});
