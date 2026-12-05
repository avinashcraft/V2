/* V2 Design Check — VS Code extension, v0.5.0.
 * Runs the bundled V2 text checker on the current file and shows the
 * result in the V2 output channel. The checker is a real copy of
 * scripts/check.mjs from the V2 repo (see v2/ in this extension) —
 * not a stub. Only local files are checked: the command works on the
 * file open in the editor, so it never sends a URL anywhere.
 *
 * Security: only check files you trust. The checker has a URL fetch
 * path that is being fixed (see v2/SECURITY.md) — this command never
 * uses it, because it only ever passes a local file path.
 */
const { execFile } = require('node:child_process');
const { join } = require('node:path');
const vscode = require('vscode');

let channel = null;

function activate(context) {
  channel = vscode.window.createOutputChannel('V2');
  const check = vscode.commands.registerCommand('v2.check', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage('V2: no file is open. Open a file first, then run V2: Check current file.');
      return;
    }
    const file = editor.document.fileName;
    if (editor.document.isUntitled) {
      vscode.window.showWarningMessage('V2: save the file first — V2 checks the file on disk.');
      return;
    }
    const checker = join(__dirname, 'v2', 'scripts', 'check.mjs');
    const args = [checker, file, '--score'];
    channel.clear();
    channel.appendLine(`V2 check — ${file}`);
    execFile(process.execPath, args, { timeout: 60000 }, (error, stdout, stderr) => {
      if (stdout) channel.append(stdout);
      if (stderr) channel.append(stderr);
      const code = error ? error.code : 0;
      channel.show(true);
      const scoreLine = (stdout || '').split('\n').find((line) => /V2 score|score:/i.test(line));
      if (code === 0) {
        vscode.window.showInformationMessage(scoreLine ? `V2: ${scoreLine.trim()}` : 'V2: no issues found.');
      } else if (code === 1) {
        vscode.window.showWarningMessage(scoreLine ? `V2: ${scoreLine.trim()} — see the V2 output channel.` : 'V2: issues found — see the V2 output channel.');
      } else {
        vscode.window.showErrorMessage(`V2: the check failed to run (exit ${code}). See the V2 output channel.`);
      }
    });
  });
  context.subscriptions.push(check, channel);
}

function deactivate() {}

module.exports = { activate, deactivate };
