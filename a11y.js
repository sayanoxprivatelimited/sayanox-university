// Accessibility preferences, stored on this device only. Applied before
// first paint by this head script so a reload never flashes the wrong
// presentation. Nothing is uploaded anywhere.
(function () {
  var MOTION_KEY = 'sayanox-motion';
  var CONTRAST_KEY = 'sayanox-contrast';

  function read() {
    try {
      return {motion: localStorage.getItem(MOTION_KEY), contrast: localStorage.getItem(CONTRAST_KEY)};
    } catch (error) {
      return {motion: null, contrast: null};
    }
  }

  function apply(prefs) {
    var motion = prefs.motion === 'reduced' ? 'reduced' : prefs.motion === 'full' ? 'full' : '';
    var contrast = prefs.contrast === 'high' ? 'high' : prefs.contrast === 'standard' ? 'standard' : '';
    if (motion) document.documentElement.dataset.motion = motion; else delete document.documentElement.dataset.motion;
    if (contrast) document.documentElement.dataset.contrast = contrast; else delete document.documentElement.dataset.contrast;
  }

  apply(read());
}());
