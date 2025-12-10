document.querySelectorAll(".text").forEach(item=>{
    const heading=item.querySelector("h1");
    const paragraph=item.querySelector("p");

    heading.addEventListener('click',()=>{
        if(paragraph.style.display==='none' || paragraph.style.display==''){
            paragraph.style.display='block';
        }
        else{
            paragraph.style.display='none';
        }
    });
});