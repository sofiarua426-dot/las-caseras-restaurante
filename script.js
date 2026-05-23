document.addEventListener('DOMContentLoaded', function() {
    const orderForm = document.getElementById('order-form');
    const formMessage = document.getElementById('form-message');

    orderForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Evita que el formulario se envíe de forma tradicional

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const orderDetails = document.getElementById('order-details').value.trim();

        // Validación de campos obligatorios
        if (name === '' || email === '' || phone === '' || address === '' || orderDetails === '') {
            formMessage.textContent = 'Pedido denegado: Asegúrate de llenar todos los campos.';
            formMessage.className = 'message error'; // Aplica la clase de error
            return; // Detiene la ejecución si faltan campos
        }

        // Si todos los campos están llenos
        formMessage.textContent = '¡Pedido realizado!Gracias por tu compra.';
        formMessage.className = 'message success'; // Aplica la clase de éxito

        // Aquí podrías añadir lógica adicional para enviar el pedido,
        // como enviarlo a un servidor, guardarlo en local storage, etc.
        // Por ahora, solo mostramos el mensaje.

        // Opcional: Limpiar el formulario después de un pedido exitoso
        // orderForm.reset();
    });

    // Para los enlaces de WhatsApp y teléfono, se asegura que el número sea correcto
    const whatsappLink = document.querySelector('.contact-info a[href^="https://wa.me/"]');
    if (whatsappLink) {
        // Podrías añadir aquí validación o formato al número si fuera necesario
        // whatsappLink.href = https://wa.me/57${whatsappLink.textContent.replace(/\D/g, '')};
    }

    // Botón 'Ir al inicio' - siempre visible, scroll suave
    const backToTop = document.getElementById('btnIrAlInicio');
    if (backToTop) {
        backToTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});