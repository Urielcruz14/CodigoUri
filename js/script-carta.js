$(document).ready(function(){
    // Ocultamos la carta al inicio
    $('.card-wrapper').css({'visibility':'hidden', 'opacity':0});

    $('.KARELY').click(function(){
        // Desvanecer y animar el sobre
        $('.envelope').css({'animation':'fall 3s linear 1', '-webkit-animation':'fall 3s linear 1'});
        $('.envelope').fadeOut(800, function() {
            // Ocultar elementos del sobre
            $('.KARELY .heart, .KARELY .text, .KARELY .front').hide();

            // Mostrar la carta centrada
            $('.card-wrapper').css({'visibility':'visible', 'opacity': 0}); // Mostrar el contenedor
            $('#card').css({
                'transform':'scale(0.1)',
                'position':'relative' // relativo dentro del body flex
            });

            // Animación de escala
            $('.card-wrapper').animate({'opacity': 1}, { // Animamos el contenedor
                duration: 1000,
                step: function(now, fx) {
                    var scale = 0.1 + now * 0.9; 
                    $('#card').css('transform', 'scale(' + scale + ')'); // Animamos la carta
                }
            });
        });
    });

    // Botón de inicio
    $('#inicioBtn').click(function(){
        window.location.href = 'inicio.html';
    });
});