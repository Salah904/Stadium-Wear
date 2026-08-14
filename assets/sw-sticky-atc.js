/**
 * Mobile sticky add-to-cart bar.
 *
 * The bar owns no state. It watches the real product form for the section and
 * mirrors the submit button's label and disabled state, then forwards its own
 * clicks to that button so Dawn's <product-form> handles the actual add.
 */
class SwStickyAtc extends HTMLElement {
  connectedCallback() {
    this.sectionId = this.dataset.sectionId;
    this.button = this.querySelector('[data-sw-sticky-submit]');
    this.priceTarget = this.querySelector('[data-sw-sticky-price]');
    this.productInfo = document.getElementById(`MainProduct-${this.sectionId}`);

    if (!this.productInfo || !this.button) return;

    this.button.addEventListener('click', this.forwardClick.bind(this));

    // Dawn re-renders the product info subtree on every variant change, which
    // swaps out both the submit button and the price node.
    this.observer = new MutationObserver(this.sync.bind(this));
    this.observer.observe(this.productInfo, { childList: true, subtree: true });

    this.watchVisibility();
    this.sync();
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.intersectionObserver?.disconnect();
  }

  get sourceButton() {
    return document.getElementById(`ProductSubmitButton-${this.sectionId}`);
  }

  get sourcePrice() {
    return document.querySelector(`#price-${this.sectionId} .price-item--sale, #price-${this.sectionId} .price-item--regular`);
  }

  forwardClick(event) {
    event.preventDefault();
    this.sourceButton?.click();
  }

  sync() {
    const source = this.sourceButton;
    if (!source) return;

    const label = source.querySelector('span')?.textContent.trim();
    if (label) this.button.textContent = label;

    this.button.disabled = source.disabled;

    const price = this.sourcePrice?.textContent.trim();
    if (price && this.priceTarget) this.priceTarget.textContent = price;

    // The re-render also detaches the node the visibility observer was
    // watching, so re-anchor it whenever that happens.
    if (this.anchor && !this.anchor.isConnected) this.watchVisibility();
  }

  /**
   * Show the bar only once the real buy buttons have scrolled out of view, so
   * it never covers the button it duplicates.
   */
  watchVisibility() {
    this.intersectionObserver?.disconnect();
    this.anchor = this.sourceButton?.closest('.product-form__buttons') || this.sourceButton;

    if (!this.anchor || !('IntersectionObserver' in window)) {
      this.hidden = false;
      return;
    }

    this.intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        this.hidden = entry.isIntersecting;
      },
      { rootMargin: '0px 0px -80px 0px' }
    );

    this.intersectionObserver.observe(this.anchor);
  }
}

if (!customElements.get('sw-sticky-atc')) {
  customElements.define('sw-sticky-atc', SwStickyAtc);
}
