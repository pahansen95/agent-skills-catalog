// Deliberate fixed-width fault: predict the difference at the two widths.
export const url = "https://journey.invalid/";
export const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<style>body{margin:0}aside{width:480px;background:#eee}</style>
<form><label>Title <input></label><button>Save</button></form>
<p role="alert"></p><p role="status"></p><aside>Fixed width example</aside>
<script>
const field=document.querySelector('input');
field.value=localStorage.getItem('title')||'';
document.querySelector('form').onsubmit=event=>{
  event.preventDefault();
  const title=field.value.trim();
  document.querySelector('[role=alert]').textContent=title?'':'Enter a title';
  if(title) setTimeout(()=>{
    localStorage.setItem('title',title);
    document.querySelector('[role=status]').textContent='Saved '+title;
  },50);
};
</script></html>`;
