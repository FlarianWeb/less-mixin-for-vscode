# LESS Mixins Autocomplete

VS Code extension providing intelligent autocomplete and IntelliSense for [@flarian/less-mixin](https://github.com/FlarianWeb/less-mixin) library.

## Features

- **Smart Autocomplete**: Intelligent suggestions for all LESS mixins
- **Parameter Hints**: Type hints and parameter information for each mixin
- **Documentation**: Inline documentation for each mixin with usage examples
- **Hover Information**: Detailed documentation on hover

## Supported Mixins

### Layout
- aspect-ratio, box-sizing, display, float, clear, position, inset, overflow, visibility, z-index, and more

### Flexbox
- flex-basis, flex-direction, flex-wrap, flex-grow, flex-shrink, order

### Grid
- grid-template-columns, grid-template-rows, grid-column, grid-row, grid-auto-flow, grid-auto-columns, grid-auto-rows

### Spacing
- gap, row-gap, column-gap

### Alignment
- justify-content, justify-items, justify-self, align-content, align-items, align-self, place-content, place-items, place-self

## Installation

Install from VS Code Marketplace or:

1. Download the `.vsix` file
2. Open VS Code
3. Go to Extensions
4. Click `...` → Install from VSIX

## Usage

Simply start typing a mixin name in any `.less` file:

```less
.my-element {
	.flex();           // Autocomplete will suggest flex mixins
	.justify-center(); // Shows documentation on hover
	.gap(16px);        // Parameter hints
}
```

## Requirements

This extension works best with the [@flarian/less-mixin](https://www.npmjs.com/package/@flarian/less-mixin) package installed in your project.

## License

MIT
