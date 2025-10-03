# Agrisphere - Extension Provider Platform

The extension_provider platform for Agrisphere.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Dependencies

This project depends on `@agrisphere/common` for shared components and utilities. Make sure the common package is built before installing dependencies:

```bash
# In the agrisphere-common directory
cd ../agrisphere-common
npm install
npm run build

# Then return to this directory
cd ../agrisphere-extension_provider
npm install
```

## Deployment

This project can be deployed independently to any static hosting service. Simply run `npm run build` and deploy the `dist` folder.
