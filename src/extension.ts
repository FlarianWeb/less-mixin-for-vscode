import * as vscode from 'vscode';
import { mixinsData, Mixin } from './mixins-data';

export function activate(context: vscode.ExtensionContext) {
	console.log('LESS Mixins Autocomplete extension activated');

	// Регистрируем провайдер автодополнения для LESS и Vue файлов
	const completionProvider = vscode.languages.registerCompletionItemProvider(
		['less', 'vue'],
		{
			provideCompletionItems(
				document: vscode.TextDocument,
				position: vscode.Position
			): vscode.CompletionItem[] {
				const linePrefix = document
					.lineAt(position)
					.text.substr(0, position.character);

				// Проверяем, что мы внутри блока стилей и после точки
				if (!linePrefix.match(/\.\s*\w*$/)) {
					return [];
				}

				// Создаём completion items для каждого миксина
				return mixinsData.map((mixin) => {
					const item = new vscode.CompletionItem(
						mixin.name,
						vscode.CompletionItemKind.Function
					);

					// Устанавливаем snippet для вставки
					item.insertText = new vscode.SnippetString(
						mixin.snippet || `.${mixin.name}();`
					);

					// Краткое описание
					item.detail = mixin.description;

					// Полная документация
					const docs = new vscode.MarkdownString();
					docs.appendMarkdown(`**${mixin.name}**\n\n`);
					docs.appendMarkdown(`${mixin.documentation}\n\n`);

					if (mixin.parameters && mixin.parameters.length > 0) {
						docs.appendMarkdown('**Параметры:**\n\n');
						mixin.parameters.forEach((param) => {
							docs.appendMarkdown(
								`- \`${param.name}\` (\`${param.type}\`) - ${param.description}\n`
							);
						});
					}

					docs.appendMarkdown(`\n*Категория: ${mixin.category}*`);
					item.documentation = docs;

					// Сортировка
					item.sortText = mixin.category + mixin.name;

					return item;
				});
			}
		},
		'.' // Trigger на точку
	);

	// Регистрируем hover provider для документации при наведении
	const hoverProvider = vscode.languages.registerHoverProvider(['less', 'vue'], {
		provideHover(document, position): vscode.Hover | undefined {
			const range = document.getWordRangeAtPosition(position);
			if (!range) {
				return undefined;
			}

			const word = document.getText(range);

			// Ищем миксин по имени
			const mixin = mixinsData.find((m) => m.name === word);
			if (!mixin) {
				return undefined;
			}

			// Создаём markdown документацию
			const docs = new vscode.MarkdownString();
			docs.appendMarkdown(`## ${mixin.name}\n\n`);
			docs.appendMarkdown(`${mixin.documentation}\n\n`);

			if (mixin.parameters && mixin.parameters.length > 0) {
				docs.appendMarkdown('### Параметры\n\n');
				mixin.parameters.forEach((param) => {
					docs.appendMarkdown(
						`- **${param.name}** (\`${param.type}\`): ${param.description}\n`
					);
				});
				docs.appendMarkdown('\n');
			}

			docs.appendMarkdown('### Использование\n\n');
			docs.appendCodeblock(mixin.snippet || `.${mixin.name}();`, 'less');

			docs.appendMarkdown(`\n\n*Категория: ${mixin.category}*`);

			return new vscode.Hover(docs);
		}
	});

	// Регистрируем signature help для параметров
	const signatureHelpProvider = vscode.languages.registerSignatureHelpProvider(
		['less', 'vue'],
		{
			provideSignatureHelp(
				document,
				position
			): vscode.SignatureHelp | undefined {
				const lineText = document.lineAt(position.line).text;
				const textBeforeCursor = lineText.substring(0, position.character);

				// Ищем имя функции (миксина) перед открывающей скобкой
				const match = textBeforeCursor.match(/\.(\w+)\([^)]*$/);
				if (!match) {
					return undefined;
				}

				const mixinName = match[1];
				const mixin = mixinsData.find((m) => m.name === mixinName);

				if (!mixin || !mixin.parameters || mixin.parameters.length === 0) {
					return undefined;
				}

				const signatureHelp = new vscode.SignatureHelp();
				const signature = new vscode.SignatureInformation(
					`.${mixin.name}(${mixin.parameters.map((p) => p.name).join(', ')})`,
					new vscode.MarkdownString(mixin.documentation)
				);

				// Добавляем информацию о каждом параметре
				mixin.parameters.forEach((param) => {
					signature.parameters.push(
						new vscode.ParameterInformation(
							param.name,
							new vscode.MarkdownString(
								`(\`${param.type}\`) ${param.description}`
							)
						)
					);
				});

				signatureHelp.signatures = [signature];
				signatureHelp.activeSignature = 0;
				signatureHelp.activeParameter = 0; // Можно улучшить определение активного параметра

				return signatureHelp;
			}
		},
		'(',
		','
	);

	context.subscriptions.push(
		completionProvider,
		hoverProvider,
		signatureHelpProvider
	);
}

export function deactivate() {}
