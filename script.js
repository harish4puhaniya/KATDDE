window.addEventListener('scroll', function() {
    const end = KATDE.getElementById('end');
    if ((window.innerHeight + window.scrollY) >= KATDE.body.offsetHeight) {
        end.style.display = 'block';
    } else {
        end.style.display = 'none';
    }
});
// window.addEventListener('scroll', function() {
//   const end = document.getElementById('bottom-fixed-div');
  
//   // Calculate the scroll position
//   const scrollPosition = window.scrollY + window.innerHeight;
//   const pageHeight = document.body.offsetHeight;
  
//   // A small tolerance (e.g., 5px) can be helpful to account for browser differences
//   const isAtBottom = scrollPosition >= pageHeight - 5;
  
//   if (isAtBottom) {
//     bottomDiv.style.opacity = '1';
//     bottomDiv.style.pointerEvents = 'auto'; // Re-enable clicks
//   } else {
//     bottomDiv.style.opacity = '0';
//     bottomDiv.style.pointerEvents = 'none'; // Disable clicks
//   }
// });