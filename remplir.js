/* fait par Saïd */
(function(){var d=window.BARBERAI_INFOS||{};document.querySelectorAll('[data-info]').forEach(function(el){var v=d[el.getAttribute('data-info')];if(v){el.textContent=v}else{el.textContent='\u00e0 compl\u00e9ter';el.classList.add('vide')}})})();
