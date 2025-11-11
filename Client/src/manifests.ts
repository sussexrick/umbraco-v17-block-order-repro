export const manifests: Array<UmbExtensionManifest> = [
    {
        type: 'blockEditorCustomView',
        alias: 'demoFeatureView',
        name: 'Block editor custom view for feature blocks',
        element: () => import('./blocks/views/feature'),
        forContentTypeAlias: 'feature'
    }
];