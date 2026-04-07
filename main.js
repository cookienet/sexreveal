/**
 * Control de lógica de la página (versión en español + parámetro dinámico)
 */

(function() {

    var color1 = '#ff95c8'; // rosa (niña)
    var color2 = '#5194f8'; // azul (niño)

    var colortxt1 = '#F860AA';
    var colortxt2 = '#7FB1ED';

    var gendertext1 = "¡Es niña!";
    var gendertext2 = "¡Es niño!";

    var color = color1;
    var colortxt = colortxt1;
    var gendertext = gendertext1;

    var surname;
    var soundHandle = new Audio();
    var triggered=false;
    var nosound=true;

    var params = new URLSearchParams(window.location.search.slice(1));

    // 👇 NUEVO: leer parámetro gender desde URL
    var genderParam = params.get('gender');

    if (genderParam === 'boy') {
        color = color2;
        colortxt = colortxt2;
        gendertext = gendertext2;
    } else {
        color = color1;
        colortxt = colortxt1;
        gendertext = gendertext1;
    }

    var pct1=0, pct2=0, pct3=0, pct4=0, pct5=0, pct6 = 0; 

    function supportsCanvas() {
        return !!document.createElement('canvas').getContext;
    };

    function checkpct() {
        if (!triggered) {
            if (pct3>15&& pct4>15 && pct5>15) {

                if(CrispyToast.toasts.length!=0){
                    CrispyToast.clearall();
                }

                $('#boy').text(gendertext);
                $('#boy').css('color',colortxt);

                $('#or').hide();
                $('#girl').hide();

                document.getElementsByTagName("body")[0].style.backgroundColor = color;
                document.getElementsByTagName("body")[0].style.backgroundImage = 'none';

                $('#H3').hide();
                $('#H4').hide();
                $('#scratcher3Pct').hide();

                confetti_effect();
            }
        }
    };

    function check1() {
        if (!triggered) {
            if ((pct1>15 && pct2>15 && pct6>15)) {
                if (CrispyToast.toasts.length===0) {
                    CrispyToast.error('Raspa otros círculos. Aún no descubres el resultado.',{ position: 'top-center', timeout: 2000});
                }
            }
        }
    }

    function check2() {
        if (!triggered) {
            if (pct3>0 && pct4>0 && pct5>0)  {
                if (pct3<15 || pct4<15 || pct5<15)  {
                   if (CrispyToast.toasts.length===0){
                        CrispyToast.success('¡Raspa un poco más!',{ position: 'top-center',timeout: 2000});
                    }
                }   
            }
        }
    }

    function scratcher1Changed() {
        pct1 = (this.fullAmount(40) * 100)|0;
        check1();
        checkpct();
    };

    function scratcher2Changed() {
        pct2 = (this.fullAmount(40) * 100)|0;
        check1();
        checkpct();
    };

    function scratcher3Changed() {
        pct3 = (this.fullAmount(40) * 100)|0;
        check2();
        checkpct();
    };

    function scratcher4Changed() {
        pct4 = (this.fullAmount(40) * 100)|0;
        check2();
        checkpct();
    };

    function scratcher5Changed() {
        pct5 = (this.fullAmount(40) * 100)|0;
        check2();
        checkpct();
    };

    function scratcher6Changed() {
        pct6 = (this.fullAmount(40) * 100)|0;
        check1();
        checkpct();
    };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    };

    function confetti_effect() {
        if(triggered==true) return;

        if (!nosound) {
            soundHandle.volume=0.5;
            soundHandle.play();
        }

        triggered=true;

        var duration = 10 * 1000;
        var end = Date.now() + duration;

        var defaults = { startVelocity: 10, spread: 360, ticks: 70, zIndex: 0 };
        var particleCount = 5 ;

        (function frame() {
            confetti({...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#FFFFFF']});
            confetti({...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#FFFFFF']});

            if (Date.now() < end) {
                requestAnimationFrame(frame);
                return;
            }

            $("#resetbutton").show();

        }());
    };

    function onResetClicked(scratchers) {

        pct1=0;
        pct2=0;
        pct3=0;
        pct4=0;
        pct5=0;
        pct6=0;

        CrispyToast.toasts=[];

        $("#scratcher3Pct").hide();
        $("#resetbutton").hide();

        for (var i = 0; i < scratchers.length; i++) {
            scratchers[i].reset();
        }

        $('#boy').text('Niño');
        $('#boy').css('color',colortxt2);

        $('#or').show();
        $('#girl').show();

        document.getElementsByTagName("body")[0].style.backgroundColor = "#ffffff";
        document.getElementsByTagName("body")[0].style.backgroundImage = 'url(images/background.jpg)';

        $('#H3').show();
        $('#H4').show();

        triggered = false;

        soundHandle.pause();
        soundHandle.currentTime = 0;    

        return false;
    };

    function initPage() {

        var scratchers = [];

        surname = params.get('surname');

        if (surname !=null && surname.replace(/\s/g, '').length) {
            $("#baby").text('¡Bebé ' + surname+'!');
        } else {
            $("#baby").text('¡el bebé!');
            surname="la";
            document.getElementById('surname').style.fontWeight="normal";
        }

        document.getElementById('surname').innerHTML= surname;
        document.getElementById('id01').style.display='block';

        $('.nosoundbtn').on("click", function () {
            document.getElementById('id01').style.display='none';
            nosound=true;
        });

        $('.withsoundbtn').on("click", function () {
            document.getElementById('id01').style.display='none';
            nosound=false;

            soundHandle = document.getElementById('soundHandle');  
            soundHandle.src = 'audio/celebrate.mp3';
        });

        document.getElementById("resetbutton").style.backgroundColor = colortxt;

        var scratchers = new Array(9);

        for (var i = 0; i < scratchers.length; i++) {
            var i1 = i + 1;
            scratchers[i] = new Scratcher('scratcher' + i1);

            scratchers[i].setImages('images/s' + i1 + 'bg.jpg','images/foreground.jpg');
        }

        scratchers[0].addEventListener('scratchesended', scratcher1Changed);
        scratchers[1].addEventListener('scratchesended', scratcher2Changed);
        scratchers[3].addEventListener('scratchesended', scratcher3Changed);
        scratchers[4].addEventListener('scratchesended', scratcher4Changed);
        scratchers[5].addEventListener('scratchesended', scratcher5Changed);
        scratchers[6].addEventListener('scratchesended', scratcher6Changed);
    };

    $(function() {
        if (supportsCanvas()) {
            initPage();
        } else {
            $('#scratcher-box').hide();
            $('#lamebrowser').show();
        }
    });

})();
