// Certably-authored, plain-English remediation guidance for common axe rules.
// This is part of the product's moat: competitors dump the raw rule, we tell
// the store owner exactly what to do in language they understand.

export const FIX_GUIDANCE: Record<string, string> = {
  "image-alt":
    "Every meaningful image needs alt text describing it (e.g. alt=\"Red leather handbag\"). Decorative images should use an empty alt=\"\" so screen readers skip them.",
  "color-contrast":
    "Text is too faint against its background. Increase the contrast so it meets at least a 4.5:1 ratio for normal text (3:1 for large text). Darken text or lighten the background.",
  "link-name":
    "This link has no readable text. Add descriptive text inside the link, or an aria-label, so screen-reader users know where it goes (avoid \"click here\").",
  "button-name":
    "This button has no accessible name. Add visible text, an aria-label, or a title so assistive tech can announce what the button does.",
  label:
    "This form field has no associated label. Wrap it in a <label> or connect one with for/id so users know what to type.",
  "html-has-lang":
    "The page is missing a language attribute. Add lang=\"en\" (or the correct language) to the <html> tag so screen readers use the right pronunciation.",
  "document-title":
    "The page has no <title>. Add a clear, unique title so users and search engines can identify the page.",
  "heading-order":
    "Headings skip levels (e.g. h1 straight to h3). Use headings in order so the page outline makes sense to screen-reader users.",
  "landmark-one-main":
    "The page has no <main> landmark. Wrap the primary content in a <main> element so users can jump straight to it.",
  "region":
    "Some content sits outside recognised landmarks. Wrap it in appropriate regions (header, nav, main, footer) for easier navigation.",
  "aria-required-attr":
    "An ARIA role is missing a required attribute. Add the attributes that role expects, or remove the role if it isn't needed.",
  "duplicate-id":
    "The same id is used more than once. Make every id unique so labels and ARIA references point to the right element.",
  "list":
    "A list isn't structured correctly. Ensure <ul>/<ol> contain only <li> children so screen readers announce the list properly.",
  "meta-viewport":
    "The viewport disables zooming. Remove user-scalable=no / maximum-scale so users can pinch-zoom the page.",
  "frame-title":
    "An iframe has no title. Add a title attribute describing its content so screen-reader users understand it.",
  "select-name":
    "This dropdown has no accessible name. Associate a <label> or add an aria-label.",
  "aria-hidden-focus":
    "A focusable element is hidden from screen readers with aria-hidden but can still be reached by keyboard. Remove it from the tab order or unhide it.",
};

export const DEFAULT_FIX =
  "Review the linked guidance for step-by-step remediation. If you're unsure, our team can generate a code-level fix for this issue.";
