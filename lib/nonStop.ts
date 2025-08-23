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
  ;['focus', 'focusin', 'pageshow', 'visibilitychange'].forEach((eventType) => {
    window.addEventListener(
      eventType,
      (e) => {
        e.stopImmediatePropagation()
      },
      true,
    )
    document.addEventListener(
      eventType,
      (e) => {
        e.stopImmediatePropagation()
      },
      true,
    )
  })
  ;['mouseenter', 'mouseover', 'mousemove'].forEach((eventType) => {
    document.addEventListener(
      eventType,
      (e) => {
        if (e.isTrusted) {
          e.stopImmediatePropagation()
        }
      },
      true,
    )
  })

  const originalAddEventListener = EventTarget.prototype.addEventListener
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    if (
      (['focus', 'visibilitychange'].includes(type) && this === window) ||
      this === document
    ) {
      console.log('Blocked event listener:', type)
      return
    }
    return originalAddEventListener.call(this, type, listener, options)
  }
}
