let noButtonClickCount = 0;
let noButtonState = 0;

// Mostrar gif inicial
document.getElementById('gifContainer').style.display = 'block';

// Botón SI
document.getElementById('siBtn').addEventListener('click', function() {
    document.getElementById('sadGifContainer').style.display = 'none';
    document.getElementById('sadGifContainer1').style.display = 'none';
    document.getElementById('sadGifContainer2').style.display = 'none';
    document.getElementById('gifContainer').style.display = 'none';
    document.getElementById('happyGifContainer').style.display = 'block';

    document.getElementById('question').style.display = 'none';
    document.getElementById('siBtn').style.display = 'none';
    document.body.classList.add('bg-green');
    document.getElementById('noBtn').style.display = 'none';

    document.getElementById('messageContainer').style.display = 'block';
    document.getElementById('messageContainer').innerHTML = '¡Oh Siii! jajaja';

    setTimeout(() => {
        document.getElementById('happyGifContainer').style.display = 'none';
        document.getElementById('happyGifContainer2').style.display = 'block';
    }, 1000);

    setTimeout(() => {
        document.getElementById('happyGifContainer2').style.display = 'none';
        document.getElementById('happyGifContainer3').style.display = 'block';
    }, 2000);

    setTimeout(() => {
        document.getElementById('happyGifContainer3').style.display = 'none';
        document.getElementById('happyGifContainer4').style.display = 'block';
    }, 3000);
});

// Botón NO
document.getElementById('noBtn').addEventListener('click', function() {
    switch (noButtonState) {
        case 0:
            document.getElementById('gifContainer').style.display = 'none';
            document.getElementById('sadGifContainer').style.display = 'block';
            document.getElementById('noBtn').innerHTML = '¡Oh no! ¿Estás seguro?';
            noButtonState++;
            break;
        case 1:
            document.getElementById('sadGifContainer').style.display = 'none';
            document.getElementById('sadGifContainer2').style.display = 'block';
            document.getElementById('noBtn').innerHTML = '¡¿Realmente estas seguro?!';
            noButtonState++;
            break;
        case 2:
            document.getElementById('sadGifContainer2').style.display = 'none';
            document.getElementById('sadGifContainer1').style.display = 'block';
            document.getElementById('noBtn').innerHTML = 'Estás seguro de verdad, ¿eh?';
            noButtonState++;
            break;
        default:
            document.getElementById('noBtn').innerHTML = 'por favooooooor';
            document.getElementById('sadGifContainer').style.display = 'none';
            document.getElementById('sadGifContainer1').style.display = 'none';
            document.getElementById('sadGifContainer2').style.display = 'none';
            document.getElementById('gifContainer').style.display = 'block';
            noButtonState = 0;
            break;
    }
});

// Botón INICIO
document.getElementById('inicioBtn').addEventListener('click', function() {
    window.location.href = "index.html";
});
