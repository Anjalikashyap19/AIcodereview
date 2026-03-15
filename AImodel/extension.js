import * as vscode from 'vscode';
const { exec } = require("child_process");

async function activate(context) {

    let command = vscode.commands.registerCommand(
        "ai-review.run",
        async function () {

            const apiKey = await vscode.window.showInputBox({
                prompt: "Enter your Gemini API Key",
                password: true
            });

            if (!apiKey) {
                vscode.window.showErrorMessage("API key required");
                return;
            }

            vscode.window.showInformationMessage("Running AI review...");

            exec(`set GEMINI_API_KEY=${apiKey} && node agent.js`, (err, stdout, stderr) => {

                if (err) {
                    vscode.window.showErrorMessage(stderr);
                    return;
                }

                vscode.window.showInformationMessage("Review completed");
                console.log(stdout);
            });

        }
    );

    context.subscriptions.push(command);
}

function deactivate() {}

module.exports = { activate, deactivate };