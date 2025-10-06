
// Simple download link behavior
document.addEventListener('click', function(e){
  if(e.target.matches('.btn[href="#download"]')){
    // trigger browser download of the bundle if hosted; here we link to GitHub Pages guide
    alert('Download the ZIP from the page owner or use the provided file from the generator.');
  }
});
