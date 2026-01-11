 const headings = document.querySelectorAll("main h2");

  
  headings.forEach(h2 => {
    h2.addEventListener("click", () => {
      
      const p = h2.nextElementSibling;
      if (p && p.tagName.toLowerCase() === "p") {
        alert(p.textContent);
      }
    });
  });