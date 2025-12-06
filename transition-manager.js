/**
 * HTMX Transition Manager Extension
 * Provides declarative transitions for swapping and removing content
 * 
 * Usage:
 *   <div hx-get="/endpoint" 
 *        transition-in="fade"
 *        transition-out="slideUp"
 *        transition-duration="300ms">
 *   </div>
 * 
 * Attributes:
 *   - transition-in: Animation when content enters (fade, slideUp, slideDown, slideLeft, slideRight, scale, etc.)
 *   - transition-out: Animation when content exits
 *   - transition-duration: Duration for both animations (default: 300ms)
 *   - transition-in-duration: Specific duration for enter animation
 *   - transition-out-duration: Specific duration for exit animation
 */

(function() {
    'use strict';

    htmx.defineExtension('transition-manager', {
        init: function(api) {
            this.api = api;
            this.debug = false;
            this.defaultDuration = '300ms';
            this.animatingElements = new WeakSet();
        },

        onEvent: function(eventName, evt) {
            if (eventName === 'htmx:beforeSwap') {
                return this.handleBeforeSwap(evt);
            }
            
            if (eventName === 'htmx:afterSwap') {
                this.handleAfterSwap(evt);
            }

            return true;
        },

        /**
         * Handle before swap - apply exit transitions to old content
         */
        handleBeforeSwap: function(evt) {
            const target = evt.detail.target;
            
            // Resolve swap style from trigger or target
            const trigger = evt.detail.requestConfig?.elt || target;
            const swapSpec = this.api.getSwapSpecification(trigger, evt.detail.swapOverride);
            const swapStyle = swapSpec.swapStyle;
            
            // Check if target or trigger has transition attributes
            const transitionOut = this.getTransitionOut(trigger, target);
            
            if (!transitionOut) {
                return true; // No transition, proceed normally
            }

            const duration = this.getTransitionDuration(trigger, target, 'out');
            
            this.log('Applying exit transition:', transitionOut, 'Duration:', duration);

            // Get elements that will be removed/replaced
            const elementsToAnimate = this.getElementsToAnimate(target, swapStyle);
            
            if (elementsToAnimate.length === 0) {
                return true; // Nothing to animate
            }

            // Prevent immediate swap
            evt.detail.shouldSwap = false;
            
            // Store the event details for later
            const detail = evt.detail;
            
            // Apply exit animation
            this.applyExitTransition(elementsToAnimate, transitionOut, duration).then(() => {
                // Resume the swap after animation using htmx.swap API
                this.api.swap(detail.target, detail.serverResponse, swapSpec);
            });

            return true;
        },

        /**
         * Handle after swap - apply enter transitions to new content
         */
        handleAfterSwap: function(evt) {
            const target = evt.detail.target;
            const trigger = evt.detail.requestConfig?.elt;
            const transitionIn = this.getTransitionIn(trigger, target);
            
            if (!transitionIn) {
                return;
            }

            const duration = this.getTransitionDuration(trigger, target, 'in');
            
            this.log('Applying enter transition:', transitionIn, 'Duration:', duration);

            // Apply enter animation to newly swapped content
            this.applyEnterTransition(target, transitionIn, duration);
        },

        /**
         * Get elements that will be affected by the swap
         */
        getElementsToAnimate: function(target, swapStyle) {
            const elements = [];
            
            switch(swapStyle) {
                case 'innerHTML':
                    // Animate children that will be removed
                    elements.push(...Array.from(target.children));
                    break;
                case 'outerHTML':
                    // Animate the target itself
                    elements.push(target);
                    break;
                case 'beforebegin':
                case 'afterbegin':
                case 'beforeend':
                case 'afterend':
                    // No removal, skip exit animation
                    break;
                case 'delete':
                    elements.push(target);
                    break;
                case 'none':
                    break;
                default:
                    // For innerHTML-like swaps
                    elements.push(...Array.from(target.children));
            }
            
            return elements;
        },

        /**
         * Apply exit transition and return promise that resolves when complete
         */
        applyExitTransition: function(elements, transitionName, duration) {
            return new Promise((resolve) => {
                if (elements.length === 0) {
                    resolve();
                    return;
                }

                let completed = 0;
                const total = elements.length;
                
                const onComplete = () => {
                    completed++;
                    if (completed >= total) {
                        resolve();
                    }
                };

                elements.forEach((el) => {
                    if (this.animatingElements.has(el)) {
                        onComplete();
                        return;
                    }

                    this.animatingElements.add(el);
                    
                    // Set duration
                    el.style.animationDuration = duration;
                    
                    // Add transition class
                    el.classList.add('htmx-transition-out', `htmx-transition-${transitionName}`);
                    
                    // Listen for animation end
                    const listener = (e) => {
                        if (e.target === el) {
                            el.removeEventListener('animationend', listener);
                            this.animatingElements.delete(el);
                            onComplete();
                        }
                    };
                    
                    el.addEventListener('animationend', listener);
                    
                    // Fallback timeout in case animationend doesn't fire
                    setTimeout(() => {
                        if (this.animatingElements.has(el)) {
                            el.removeEventListener('animationend', listener);
                            this.animatingElements.delete(el);
                            onComplete();
                        }
                    }, this.parseDuration(duration) + 50);
                });
            });
        },

        /**
         * Apply enter transition to newly added content
         */
        applyEnterTransition: function(target, transitionName, duration) {
            // Set duration
            target.style.animationDuration = duration;
            
            // Add transition class
            target.classList.add('htmx-transition-in', `htmx-transition-${transitionName}`);
            
            // Clean up after animation
            const cleanup = () => {
                target.classList.remove('htmx-transition-in', `htmx-transition-${transitionName}`);
                target.style.animationDuration = '';
            };
            
            target.addEventListener('animationend', cleanup, { once: true });
            
            // Fallback cleanup
            setTimeout(cleanup, this.parseDuration(duration) + 50);
        },

        /**
         * Get transition-out value from trigger or target
         */
        getTransitionOut: function(trigger, target) {
            return trigger?.getAttribute('transition-out') || 
                   target?.getAttribute('transition-out') || 
                   null;
        },

        /**
         * Get transition-in value from trigger or target
         */
        getTransitionIn: function(trigger, target) {
            return trigger?.getAttribute('transition-in') || 
                   target?.getAttribute('transition-in') || 
                   null;
        },

        /**
         * Get transition duration
         */
        getTransitionDuration: function(trigger, target, type) {
            const specificAttr = `transition-${type}-duration`;
            const genericAttr = 'transition-duration';
            
            return trigger?.getAttribute(specificAttr) ||
                   trigger?.getAttribute(genericAttr) ||
                   target?.getAttribute(specificAttr) ||
                   target?.getAttribute(genericAttr) ||
                   this.defaultDuration;
        },

        /**
         * Parse duration string to milliseconds
         */
        parseDuration: function(duration) {
            const num = parseFloat(duration);
            if (duration.includes('ms')) {
                return num;
            }
            if (duration.includes('s')) {
                return num * 1000;
            }
            return num; // Assume milliseconds
        },

        /**
         * Debug logging
         */
        log: function(...args) {
            if (this.debug) {
                console.log('%c🎭 HTMX Transition Manager:', 'color: #ec4899; font-weight: bold;', ...args);
            }
        }
    });
})();
