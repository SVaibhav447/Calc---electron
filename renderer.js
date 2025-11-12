
(function () {

    let justEvaluated = false;


  function showInDisplay(text) {
    const d = document.getElementById('display');
    if (d) d.textContent = text;
    else console.warn('display element not found to show:', text);
  }

  function log(...args) {
    console.log('[calc]', ...args);
  }

  try {
    document.addEventListener('DOMContentLoaded', () => {
      log('DOM loaded');
      const display = document.getElementById('display');
      const keys = document.querySelector('.keys');

      if (!display) {
        const fallback = document.createElement('div');
        fallback.textContent = 'ERROR: no #display element';
        document.body.prepend(fallback);
        console.error('No element with id="display" found in DOM.');
        return;
      }
      if (!keys) {
        showInDisplay('ERROR: no .keys');
        console.error('No element with class="keys" found in DOM.');
        return;
      }

      let current = '';

      function updateDisplay(text) {
        current = String(text || '');
        display.textContent = current === '' ? '0' : current;
        log('display ->', display.textContent);
      }

      function sanitizeExpression(expr) {
        if (!/^[0-9+\-*/.()\s]+$/.test(expr)) throw new Error('Invalid characters in expression');
        return expr.replace(/(^|\D)0+(\d)/g, '$1$2');
      }

      function calculate(expr) {
        try {
          expr = sanitizeExpression(expr);
          // eslint-disable-next-line no-eval
          const value = eval(expr);
          if (value === Infinity || Number.isNaN(value)) return 'Error';
          return String(value);
        } catch (e) {
          console.error('calc error', e);
          return 'Error';
        }
      }

      keys.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        const action = btn.dataset.action;
        const key = btn.textContent.trim();
        log('click', { action, key, classList: btn.className });

        if (action === 'clear') { updateDisplay(''); return; }
        if (action === 'back') { updateDisplay(current.slice(0, -1)); return; }
        if (action === '=') {
            updateDisplay(calculate(current)); 
            justEvaluated = true;
            return;
        
        }

        if (btn.classList.contains('number')) {
            if (justEvaluated) {
                 current = '';
             justEvaluated = false;
                                 }
          if (key === '.') {
            const parts = current.split(/[^0-9.]/);
            const last = parts[parts.length - 1];
            if (last.includes('.')) return;
          }
          updateDisplay(current + key);
          return;
        }

        if (btn.classList.contains('operator')) {
            justEvaluated = false;
          const op = btn.dataset.action;
          if (!current) return;
          if (/[+\-*/]$/.test(current)) {
            updateDisplay(current.slice(0, -1) + op);
          } else {
            updateDisplay(current + op);
          }
          return;
        }
      });

      window.addEventListener('keydown', (e) => {
        log('key', e.key);
        if (e.key === 'Enter') { e.preventDefault(); updateDisplay(calculate(current)); return; }
        if (e.key === 'Backspace') { updateDisplay(current.slice(0, -1)); return; }
        if (e.key === 'Delete') { updateDisplay(''); return; }
        const allowed = '0123456789.+-*/()';
        if (allowed.includes(e.key)) {
          if ('+-*/'.includes(e.key)) {
            if (!current) return;
            if (/[+\-*/]$/.test(current)) {
              updateDisplay(current.slice(0, -1) + e.key);
              return;
            }
          }
          updateDisplay(current + e.key);
        }
      });

      // initial
      updateDisplay('');
      log('renderer initialized successfully');
    });
  } catch (err) {
    console.error('Renderer init exception:', err);
    try { showInDisplay('Renderer Init Error'); } catch {}
  }
})();
