/**
 * Roda no <head> antes da pintura: aplica o tema salvo ou o do sistema,
 * e segue o sistema enquanto o usuário não escolher manualmente.
 */
export const themeScript = `(function(){try{
var m=window.matchMedia('(prefers-color-scheme: dark)');
function apply(){var s=localStorage.getItem('theme');
document.documentElement.classList.toggle('dark',s?s==='dark':m.matches);}
apply();m.addEventListener('change',apply);
}catch(e){}})();`;
