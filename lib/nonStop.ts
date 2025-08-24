export function nonStop() {
  Object.defineProperty(document, 'hidden', {
    get: () => false,
    configurable: true,
  })

  Object.defineProperty(document, 'visibilityState', {
    get: () => 'visible',
    configurable: true,
  })
  document.hasFocus = () => true
  const originalAddEventListener = EventTarget.prototype.addEventListener
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    if (this === window || this === document) {
      console.log('Adding event listener:', this, type)
      if (
        [
          'focus',
          'focusin',
          'pageshow',
          'visibilitychange',
          'mouseenter',
          'mouseover',
          'mousemove',
        ].includes(type)
      ) {
        console.log('Blocked event listener:', this, type)
        return
      }
    }
    return originalAddEventListener.call(this, type, listener, options)
  }
}
