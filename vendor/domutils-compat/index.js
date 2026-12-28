// The patched line of domutils starts at 4.1.0, and 4.0 dropped seven names
// that 3.x had: the type guards it re-exported from domhandler, and
// findOneChild. The cheerio and css-select that Docusaurus 3 builds with
// still call them (css-select uses domutils itself as its default adapter,
// `adapter.isTag`), so with plain domutils 4 every selector throws.
//
// This package stands in for `domutils` (see `overrides` in package.json) and
// is domutils 4 with those names back. Only the build reaches it. Remove it
// once Docusaurus's dependencies use domutils 4 themselves.
import {findOne} from 'domutils-4';

export * from 'domutils-4';
export {hasChildren, isCDATA, isComment, isDocument, isTag, isText} from 'domhandler';

// domutils 3: the first of `nodes` itself (never a descendant) that passes.
export function findOneChild(test, nodes) {
  return findOne(test, nodes, false);
}
