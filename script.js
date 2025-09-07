'use strict';

// Obtiene el elemento envía flores
const actionLink = document.querySelector('.action-link');

// Obtiene los botones de la clase 'btn' (Comprar)
const buyButtons = document.querySelectorAll('.btn');

// Obtiene el botón iniciar sesión 
const loginButton = document.querySelector('.btn-login');

// Cambia el texto cuando el mouse se sobreponga
actionLink.addEventListener('mouseover', () => {
    actionLink.textContent = 'Envía Bouquets';
});

// Se agrega un event listener para que el texto vuelva hacer el mismo
actionLink.addEventListener('mouseout', () => {
    actionLink.textContent = 'Envía Flores';
});

// Desaparece el botón comprar
buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        button.style.display = 'none';
    });
});

// Muestra la alerta de iniciar sesión 
loginButton.addEventListener('click', () => {
    alert('Bienvenido a Flormanía');
});