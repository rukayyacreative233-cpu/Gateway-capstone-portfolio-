function savePortfolioPDF(){window.print();}
window.addEventListener('beforeprint',()=>{document.querySelectorAll('img').forEach(img=>{if(!img.complete)img.loading='eager';});});