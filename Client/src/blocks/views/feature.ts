import { html, customElement, LitElement, property, repeat } from '@umbraco-cms/backoffice/external/lit';
import { UmbElementMixin } from '@umbraco-cms/backoffice/element-api';
import type { UmbBlockEditorCustomViewElement } from '@umbraco-cms/backoffice/block-custom-view';

@customElement('demo-feature')
export class FeatureView extends UmbElementMixin(LitElement) implements UmbBlockEditorCustomViewElement {

    @property({ attribute: false })
    content?: any;
    constructor() {
        super();
    }

    override render() {
        return html`<h2>Feature block custom view</h2>
                ${this?.content?.childBlockList?.contentData ? repeat(this.content?.childBlockList?.contentData,
            (child: any) => child.key,
            (child: any) => {
                const label = child?.values.find((props: any) => props.alias == "label")?.value;

                return html`<p>${label}</p>`
            }
        ) : null}`;
    }
}

export default FeatureView;