import { LitElement as u, repeat as p, html as c, property as m, customElement as f } from "@umbraco-cms/backoffice/external/lit";
import { UmbElementMixin as v } from "@umbraco-cms/backoffice/element-api";
var h = Object.defineProperty, b = Object.getOwnPropertyDescriptor, i = (t, r, l, n) => {
  for (var e = n > 1 ? void 0 : n ? b(r, l) : r, a = t.length - 1, s; a >= 0; a--)
    (s = t[a]) && (e = (n ? s(r, l, e) : s(e)) || e);
  return n && e && h(r, l, e), e;
};
let o = class extends v(u) {
  constructor() {
    super();
  }
  render() {
    return c`<h2>Feature block custom view</h2>
                ${this?.content?.childBlockList?.contentData ? p(
      this.content?.childBlockList?.contentData,
      (t) => t.key,
      (t) => {
        const r = t?.values.find((l) => l.alias == "label")?.value;
        return c`<p>${r}</p>`;
      }
    ) : null}`;
  }
};
i([
  m({ attribute: !1 })
], o.prototype, "content", 2);
o = i([
  f("demo-feature")
], o);
const w = o;
export {
  o as FeatureView,
  w as default
};
//# sourceMappingURL=feature-DRqWLxuC.js.map
