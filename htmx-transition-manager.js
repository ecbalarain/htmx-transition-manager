/**
 * HTMX Transition Manager Extension
 * Provides declarative transitions for swapping and removing content
 * Version: 1.0.0
 * 
 * @description Single-file version with embedded CSS animations
 * @author ecbalarain
 * @license MIT
 * 
 * Usage:
 *   <body hx-ext="transition-manager">
 *   <div hx-get="/endpoint" 
 *        transition-in="fade"
 *        transition-out="slideUp"
 *        transition-duration="300ms">
 *   </div>
 * 
 * Attributes:
 *   - transition-in: Animation when content enters
 *   - transition-out: Animation when content exits
 *   - transition-duration: Duration for both animations (default: 300ms)
 *   - transition-in-duration: Specific duration for enter animation
 *   - transition-out-duration: Specific duration for exit animation
 * 
 * Available Animations:
 *   fade, slideUp, slideDown, slideLeft, slideRight, 
 *   scale, scaleUp, flip, zoom, collapse, bounce
 */

(function() {
    'use strict';

    // Inject CSS styles on load
    (function injectStyles() {
        if (document.getElementById('htmx-transition-manager-styles')) return;
        
        const css = `
/* HTMX Transition Manager Styles */
.htmx-transition-in,
.htmx-transition-out {
    animation-fill-mode: both;
    animation-timing-function: ease-in-out;
}

/* Fade */
@keyframes htmx-fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes htmx-fade-in { from { opacity: 0; } to { opacity: 1; } }
.htmx-transition-out.htmx-transition-fade { animation-name: htmx-fade-out; }
.htmx-transition-in.htmx-transition-fade { animation-name: htmx-fade-in; }

/* Slide Up */
@keyframes htmx-slide-up-out { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(-20px); } }
@keyframes htmx-slide-up-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
.htmx-transition-out.htmx-transition-slideUp { animation-name: htmx-slide-up-out; }
.htmx-transition-in.htmx-transition-slideUp { animation-name: htmx-slide-up-in; }

/* Slide Down */
@keyframes htmx-slide-down-out { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(20px); } }
@keyframes htmx-slide-down-in { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
.htmx-transition-out.htmx-transition-slideDown { animation-name: htmx-slide-down-out; }
.htmx-transition-in.htmx-transition-slideDown { animation-name: htmx-slide-down-in; }

/* Slide Left */
@keyframes htmx-slide-left-out { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(-20px); } }
@keyframes htmx-slide-left-in { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
.htmx-transition-out.htmx-transition-slideLeft { animation-name: htmx-slide-left-out; }
.htmx-transition-in.htmx-transition-slideLeft { animation-name: htmx-slide-left-in; }

/* Slide Right */
@keyframes htmx-slide-right-out { from { opacity: 1; transform: translateX(0); } to { opacity: 0; transform: translateX(20px); } }
@keyframes htmx-slide-right-in { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
.htmx-transition-out.htmx-transition-slideRight { animation-name: htmx-slide-right-out; }
.htmx-transition-in.htmx-transition-slideRight { animation-name: htmx-slide-right-in; }

/* Scale */
@keyframes htmx-scale-out { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(0.95); } }
@keyframes htmx-scale-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
.htmx-transition-out.htmx-transition-scale { animation-name: htmx-scale-out; }
.htmx-transition-in.htmx-transition-scale { animation-name: htmx-scale-in; }

/* Scale Up */
@keyframes htmx-scale-up-out { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(1.05); } }
@keyframes htmx-scale-up-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
.htmx-transition-out.htmx-transition-scaleUp { animation-name: htmx-scale-up-out; }
.htmx-transition-in.htmx-transition-scaleUp { animation-name: htmx-scale-up-in; }

/* Flip */
@keyframes htmx-flip-out { from { opacity: 1; transform: rotateX(0deg); } to { opacity: 0; transform: rotateX(90deg); } }
@keyframes htmx-flip-in { from { opacity: 0; transform: rotateX(-90deg); } to { opacity: 1; transform: rotateX(0deg); } }
.htmx-transition-out.htmx-transition-flip { animation-name: htmx-flip-out; }
.htmx-transition-in.htmx-transition-flip { animation-name: htmx-flip-in; }

/* Zoom */
@keyframes htmx-zoom-out { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(0); } }
@keyframes htmx-zoom-in { from { opacity: 0; transform: scale(0); } to { opacity: 1; transform: scale(1); } }
.htmx-transition-out.htmx-transition-zoom { animation-name: htmx-zoom-out; }
.htmx-transition-in.htmx-transition-zoom { animation-name: htmx-zoom-in; }

/* Collapse */
@keyframes htmx-collapse-out { from { opacity: 1; max-height: 500px; transform: scaleY(1); } to { opacity: 0; max-height: 0; transform: scaleY(0); } }
@keyframes htmx-collapse-in { from { opacity: 0; max-height: 0; transform: scaleY(0); } to { opacity: 1; max-height: 500px; transform: scaleY(1); } }
.htmx-transition-out.htmx-transition-collapse { animation-name: htmx-collapse-out; overflow: hidden; }
.htmx-transition-in.htmx-transition-collapse { animation-name: htmx-collapse-in; overflow: hidden; }

/* Bounce */
@keyframes htmx-bounce-out { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(0.3); } }
@keyframes htmx-bounce-in { from { opacity: 0; transform: scale(0.3); } to { opacity: 1; transform: scale(1); } }
.htmx-transition-out.htmx-transition-bounce { animation-name: htmx-bounce-out; animation-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55); }
.htmx-transition-in.htmx-transition-bounce { animation-name: htmx-bounce-in; animation-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55); }

/* Accessibility: Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
    .htmx-transition-in,
    .htmx-transition-out {
        animation-duration: 0.01ms !important;
    }
}
`;
        
        const style = document.createElement('style');
        style.id = 'htmx-transition-manager-styles';
        style.textContent = css;
        document.head.appendChild(style);
    })();

    // Define the extension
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

        handleBeforeSwap: function(evt) {
            const target = evt.detail.target;
            const trigger = evt.detail.requestConfig?.elt || target;
            const swapSpec = this.api.getSwapSpecification(trigger, evt.detail.swapOverride);
            const swapStyle = swapSpec.swapStyle;
            const transitionOut = this.getTransitionOut(trigger, target);
            
            if (!transitionOut) return true;

            const duration = this.getTransitionDuration(trigger, target, 'out');
            this.log('Exit transition:', transitionOut, 'Duration:', duration);

            const elementsToAnimate = this.getElementsToAnimate(target, swapStyle);
            if (elementsToAnimate.length === 0) return true;

            evt.detail.shouldSwap = false;
            const detail = evt.detail;
            
            this.applyExitTransition(elementsToAnimate, transitionOut, duration).then(() => {
                this.api.swap(detail.target, detail.serverResponse, swapSpec);
            });

            return true;
        },

        handleAfterSwap: function(evt) {
            const target = evt.detail.target;
            const trigger = evt.detail.requestConfig?.elt;
            const transitionIn = this.getTransitionIn(trigger, target);
            
            if (!transitionIn) return;

            const duration = this.getTransitionDuration(trigger, target, 'in');
            this.log('Enter transition:', transitionIn, 'Duration:', duration);
            this.applyEnterTransition(target, transitionIn, duration);
        },

        getElementsToAnimate: function(target, swapStyle) {
            const elements = [];
            switch(swapStyle) {
                case 'innerHTML':
                    elements.push(...Array.from(target.children));
                    break;
                case 'outerHTML':
                case 'delete':
                    elements.push(target);
                    break;
                default:
                    if (['beforebegin', 'afterbegin', 'beforeend', 'afterend', 'none'].indexOf(swapStyle) === -1) {
                        elements.push(...Array.from(target.children));
                    }
            }
            return elements;
        },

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
                    if (completed >= total) resolve();
                };

                elements.forEach((el) => {
                    if (this.animatingElements.has(el)) {
                        onComplete();
                        return;
                    }

                    this.animatingElements.add(el);
                    el.style.animationDuration = duration;
                    el.classList.add('htmx-transition-out', `htmx-transition-${transitionName}`);
                    
                    const listener = (e) => {
                        if (e.target === el) {
                            el.removeEventListener('animationend', listener);
                            this.animatingElements.delete(el);
                            onComplete();
                        }
                    };
                    
                    el.addEventListener('animationend', listener);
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

        applyEnterTransition: function(target, transitionName, duration) {
            target.style.animationDuration = duration;
            target.classList.add('htmx-transition-in', `htmx-transition-${transitionName}`);
            
            const cleanup = () => {
                target.classList.remove('htmx-transition-in', `htmx-transition-${transitionName}`);
                target.style.animationDuration = '';
            };
            
            target.addEventListener('animationend', cleanup, { once: true });
            setTimeout(cleanup, this.parseDuration(duration) + 50);
        },

        getTransitionOut: function(trigger, target) {
            return trigger?.getAttribute('transition-out') || target?.getAttribute('transition-out') || null;
        },

        getTransitionIn: function(trigger, target) {
            return trigger?.getAttribute('transition-in') || target?.getAttribute('transition-in') || null;
        },

        getTransitionDuration: function(trigger, target, type) {
            const specificAttr = `transition-${type}-duration`;
            const genericAttr = 'transition-duration';
            return trigger?.getAttribute(specificAttr) || trigger?.getAttribute(genericAttr) ||
                   target?.getAttribute(specificAttr) || target?.getAttribute(genericAttr) ||
                   this.defaultDuration;
        },

        parseDuration: function(duration) {
            const num = parseFloat(duration);
            if (duration.includes('ms')) return num;
            if (duration.includes('s')) return num * 1000;
            return num;
        },

        log: function(...args) {
            if (this.debug) {
                console.log('%c🎭 HTMX Transition Manager:', 'color: #ec4899; font-weight: bold;', ...args);
            }
        }
    });
})();
