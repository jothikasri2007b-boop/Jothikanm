// script.js — small interactions

// fill year in footer

document.addEventListener('DOMContentLoaded',()=>{

  const y = new Date().getFullYear();

  document.getElementById('year').textContent = y;

  // simple contact form feedback

  const sendBtn = document.getElementById('sendBtn');

  const status = document.getElementById('formStatus');

  sendBtn.addEventListener('click',()=>{

    const name = document.getElementById('name').value.trim();

    const email = document.getElementById('email').value.trim();

    const msg = document.getElementById('message').value.trim();

    if(!name || !email || !msg){

      status.textContent = 'Please fill all fields before sending.';return;

    }

    status.textContent = `Thanks ${name}! I'll get back to you soon.`;

    // in a real site you'd POST this to a backend. For now we just simulate.

    setTimeout(()=>{document.getElementById('contactForm').reset();},1200);

  });

  // theme toggle (simple)

  const tbtn = document.querySelector('.theme-toggle');

  tbtn.addEventListener('click',()=>{

    document.body.classList.toggle('dark-mode');

    tbtn.textContent = document.body.classList.contains('dark-mode') ? '☼' : '✦';

  });

});