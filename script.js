$(document).ready(function () {
    
    var mittensleft = 0;
    var mittensright = 0;
    var glovesleft = 0;
    var glovesright = 0;
    var bootsleft = 0;
    var bootsright = 0;
    var thermotop = 0;
    var thermolegs = 0;
    var fleecetop = 0;
    var fleecelegs = 0;
    var balaklava = 0;
    var shapka = 0;
    var ochki = 0;
    var kurtka = 0;
    var kombez = 0;
    var fonar = 0;
    var raket = 0;
    
        $('.begin_btn').click(function() {
            $('.popup_begin').fadeOut(600);
            $('.board').fadeIn(1200);
        });
    
        $(".stuff").draggable();
        $(".stuff").draggable({
            containment: ".board"
        });
        
            
        var zindex;
        $(".stuff").draggable({  
            start: function (e) {
                var $this = $(this);
                zindex = $this.css('z-index');
                $this.css('z-index', 100000000);
            },
            stop: function () {
                $(this).css('z-index', "auto");
            }
            });

        
        $("#kuhlyanka, #palatka, #shkura, #raincoat, #garpun, #snegostupy_left, #snegostupy_right, #furboots_left, #furboots_right, #deerboots_left, #deerboots_right, #chuni_left, #chuni_right, #skirt, #shirt, #maska, #fonarik, #raketnitsa").draggable({
            revert: true
        });
    
        $("#balaklava, #shapka, #mittens_left, #mittens_right, #boots_left, #boots_right, #ochki, #thermotop, #fleecetop, #kurtka, #thermolegs, #fleecelegs, #kombez, #gloves_left, #gloves_right").draggable({
            revert: "invalid"
        });
        
            
		$(".head").droppable({
            accept: ".headok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "balaklava") {
                    $("#balaklava").addClass("balakhome");
                    $('.balaklava_popup').delay(100).fadeIn();
                    $("#balaklava").draggable("disable");
                    balaklava = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "shapka") {
                    $("#shapka").addClass("shapkahome");
                    $('.shapka_popup').delay(100).fadeIn();
                    $("#shapka").draggable("disable");
                    shapka = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "ochki") {
                    $("#ochki").addClass("ochkihome");
                    $('.ochki_popup').delay(100).fadeIn();
                    $("#ochki").draggable("disable");
                    ochki = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
            },
            over: function(event, ui) { 
                if (ui.draggable.attr("id") == "maska") {
                        $("#maska").draggable({
                            start: function(event, ui) {
                                $("#maska").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#maska").addClass("shkaf");
                                $('.maska_popup').delay(100).fadeIn();
                                $("#maska").draggable("disable");
                            }
                        })
                    }
        }
        });
            
    
        $(".bodytop").droppable({
            accept: ".bodytopok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "thermotop") {
                    $("#thermotop").addClass("thermotophome");
                    thermotop = 1;
                }
                if (thermotop == 1 && thermolegs == 1) {
                    $('.thermo_popup').delay(100).fadeIn();
                    $("#thermotop, #thermolegs").draggable("disable");
                    thermotop = 8;
                    thermolegs = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                
                
                if (ui.draggable.attr("id") == "fleecetop") {
                    $("#fleecetop").addClass("fleecetophome");
                    fleecetop = 1;
                }
                if (fleecetop == 1 && fleecelegs == 1) {
                    $('.fleece_popup').delay(100).fadeIn();
                    $("#fleecetop, #fleecelegs").draggable("disable");
                    fleecetop = 8;
                    fleecelegs = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "kurtka") {
                    $("#kurtka").addClass("kurtkahome");
                    $('.kurtka_popup').delay(100).fadeIn();
                    $("#kurtka").draggable("disable");
                    kurtka = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
             },
            
            over: function(event, ui) {
                if (ui.draggable.attr("id") == "shirt") {
                        $("#shirt").draggable({
                            start: function(event, ui) {
                                $("#shirt").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#shirt").addClass("shkaf");
                                $('.shirt_popup').delay(100).fadeIn();
                                $("#shirt").draggable("disable");
                            }
                        })
                    }
            }
        });
    
        $(".lefthand").droppable({
            accept: ".lefthandok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "mittens_left") {
                    $("#mittens_left").addClass("mittenslefthome");
                    mittensleft = 1;
                }
                if (mittensleft == 1 && mittensright == 1) {
                    $('.mittens_popup').delay(100).fadeIn();
                    $("#rope_mit").fadeOut(200);
                    $("#mittens_right, #mittens_left").draggable("disable");
                    mittensleft = 8;
                    mittensright = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "gloves_left") {
                    $("#gloves_left").addClass("gloveslefthome");
                    glovesleft = 1;
                }
                if (glovesleft == 1 && glovesright == 1) {
                    $('.gloves_popup').delay(100).fadeIn();
                    $("#rope_gl").fadeOut(200);
                    $("#gloves_right, #gloves_left").draggable("disable");
                    glovesleft = 8;
                    glovesright = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
            }
        });
            
    
        $(".righthand").droppable({
            accept: ".righthandok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "mittens_right") {
                    $("#mittens_right").addClass("mittensrighthome");
                    mittensright = 1;
                }
                if (mittensleft == 1 && mittensright == 1) {
                    $('.mittens_popup').delay(100).fadeIn();
                    $("#rope_mit").fadeOut(200);
                    $("#mittens_right, #mittens_left").draggable("disable");
                    mittensleft = 8;
                    mittensright = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "gloves_right") {
                    $("#gloves_right").addClass("glovesrighthome");
                    glovesright = 1;
                }
                if (glovesleft == 1 && glovesright == 1) {
                    $('.gloves_popup').delay(100).fadeIn();
                    $("#rope_gl").fadeOut(200);
                    $("#gloves_right, #gloves_left").draggable("disable");
                    glovesleft = 8;
                    glovesright = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
            }
        });

        
    
        $(".legs").droppable({
            accept: ".legsok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "thermolegs") {
                    $("#thermolegs").addClass("thermolegshome");
                    thermolegs = 1;
                }
                if (thermotop == 1 && thermolegs == 1) {
                    $('.thermo_popup').delay(100).fadeIn();
                    $("#thermotop, #thermolegs").draggable("disable");
                    thermotop = 8;
                    thermolegs = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "fleecelegs") {
                    $("#fleecelegs").addClass("fleecelegshome");
                    fleecelegs = 1;
                }
                if (fleecetop == 1 && fleecelegs == 1) {
                    $('.fleece_popup').delay(100).fadeIn();
                    $("#fleecetop, #fleecelegs").draggable("disable");
                    fleecetop = 8;
                    fleecelegs = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
            },
            over: function(event, ui) {
                if (ui.draggable.attr("id") == "skirt") {
                        $("#skirt").draggable({
                            start: function(event, ui) {
                                $("#skirt").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#skirt").addClass("shkaf");
                                $('.skirt_popup').delay(100).fadeIn();
                                $("#skirt").draggable("disable");
                            }
                      })
                }
            }
        });
    
        $(".bodywhole").droppable({
            accept: ".bodywholeok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "kombez") {
                    $("#kombez").addClass("kombezhome");
                    $('.kombez_popup').delay(100).fadeIn();
                    $("#kombez").draggable("disable");
                    kombez = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "fonarik") {
                    $("#fonarik").animate({'top':'691px', 'left':'43px'}, 300);
                    $("#fonarik").fadeOut(function(){
                            $(".pocket_small").css({
                                "background-image": "url(img/pocket_sm_filled.svg), url(img/pocket_small.svg)"
                                });
                            $('.fonarik_popup').delay(100).fadeIn();
                            $("#fonarik").revert(false);
                                });
                    fonar = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                        $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "raketnitsa") {
                    $("#raketnitsa").animate({'top':'658px', 'left':'80px'}, 300);
                    $("#raketnitsa").fadeOut(function(){
                            $(".pocket_big").css({
                                "background-image": "url(img/pocket_big_filled.svg), url(img/pocket_big.svg)"
                                });
                            $(".raketnitsa_popup").delay(100).fadeIn();
                            $("#raketnitsa").revert(false);
                                });
                    raket = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                        $('.popup_end').delay(1500).fadeIn();
                    }
                }
            },
            over: function(event, ui) { 
                
                    if (ui.draggable.attr("id") == "kuhlyanka") {
                        $("#kuhlyanka").draggable({
                            start: function(event, ui) {
                                $("#kuhlyanka").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#kuhlyanka").addClass("shkaf");
                                $('.kuhlyanka_popup').delay(100).fadeIn();
                                $("#kuhlyanka").draggable("disable");
                            }
                         })
                    }
                    if (ui.draggable.attr("id") == "palatka") {
                        $("#palatka").draggable({
                            start: function(event, ui) {
                                $("#palatka").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#palatka").addClass("shkaf");
                                $('.palatka_popup').delay(100).fadeIn();
                                $("#palatka").draggable("disable");
                            }
                        })
                    }
                    if (ui.draggable.attr("id") == "shkura") {
                        $("#shkura").draggable({
                            start: function(event, ui) {
                                $("#shkura").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#shkura").addClass("shkaf");
                                $('.shkura_popup').delay(100).fadeIn();
                                $("#shkura").draggable("disable");
                            }
                        })
                    }
                    if (ui.draggable.attr("id") == "garpun") {
                        $("#garpun").draggable({
                            start: function(event, ui) {
                                $("#garpun").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#garpun").addClass("shkaf");
                                $('.garpun_popup').delay(100).fadeIn();
                                $("#garpun").draggable("disable");
                            }
                        })
                    }
                    if (ui.draggable.attr("id") == "raincoat") {
                        $("#raincoat").draggable({
                            start: function(event, ui) {
                                $("#raincoat").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#raincoat").addClass("shkaf");
                                $('.raincoat_popup').delay(100).fadeIn();
                                $("#raincoat").draggable("disable");
                            }
                        })
                    }
                }
            });

        $(".backpack").droppable({
            accept: ".backpackok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "fonarik") {
                    $("#fonarik").animate({'top':'691px', 'left':'43px'}, 300);
                    $("#fonarik").fadeOut(function(){
                            $(".pocket_small").css({
                                "background-image": "url(img/pocket_sm_filled.svg), url(img/pocket_small.svg)"
                                });
                            $('.fonarik_popup').delay(100).fadeIn();
                            $("#fonarik").revert(false);
                                });
                    fonar = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                        $('.popup_end').delay(1500).fadeIn();
                    }
                }
                if (ui.draggable.attr("id") == "raketnitsa") {
                    $("#raketnitsa").animate({'top':'658px', 'left':'80px'}, 300);
                    $("#raketnitsa").fadeOut(function(){
                            $(".pocket_big").css({
                                "background-image": "url(img/pocket_big_filled.svg), url(img/pocket_big.svg)"
                                });
                            $(".raketnitsa_popup").delay(100).fadeIn();
                            $("#raketnitsa").revert(false);
                                });
                    raket = 1;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                        $('.popup_end').delay(1500).fadeIn();
                    }
                }
            }
        }); 
    
        $(".leftfoot").droppable({
            accept: ".leftfootok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "boots_left") {
                    $("#boots_left").addClass("bootslefthome");
                    bootsleft = 1;
                }
                if (bootsleft == 1 && bootsright == 1) {
                    $('.boots_popup').delay(100).fadeIn();
                    bootsleft = 8;
                    bootsright = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
            },
            over: function(event, ui) { 
                if (ui.draggable.attr("id") == "snegostupy_left") {
                        $("#snegostupy_left").draggable({
                            start: function(event, ui) {
                                $("#snegostupy_left").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#snegostupy_left").addClass("shkaf");
                                $('.snegostupy_popup').delay(100).fadeIn();
                                $("#snegostupy_right, #snegostupy_left").draggable("disable");
                            }
                        })
                    }
                if (ui.draggable.attr("id") == "furboots_left") {
                        $("#furboots_left").draggable({
                            start: function(event, ui) {
                                $("#furboots_left").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#furboots_left").addClass("shkaf");
                                $('.furboots_popup').delay(100).fadeIn();
                                $("#furboots_right, #furboots_left").draggable("disable");
                            }
                        })
                    }
                if (ui.draggable.attr("id") == "deerboots_left") {
                        $("#deerboots_left").draggable({
                            start: function(event, ui) {
                                $("#deerboots_left").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#deerboots_left").addClass("shkaf");
                                $('.deerboots_popup').delay(100).fadeIn();
                                $("#deerboots_right, #deerboots_left").draggable("disable");
                            }
                        })
                    }
                if (ui.draggable.attr("id") == "chuni_left") {
                        $("#chuni_left").draggable({
                            start: function(event, ui) {
                                $("#chuni_left").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#chuni_left").addClass("shkaf");
                                $('.chuni_popup').delay(100).fadeIn();
                                $("#chuni_right, #chuni_left").draggable("disable");
                            }
                        })
                    }
            }
        });
    
    
        $(".rightfoot").droppable({
            accept: ".rightfootok",
            tolerance: "touch",
            drop: function(event, ui){
                if (ui.draggable.attr("id") == "boots_right") {
                    $("#boots_right").addClass("bootsrighthome");
                    bootsright = 1;
                }
                if (bootsleft == 1 && bootsright == 1) {
                    $('.boots_popup').delay(100).fadeIn();
                    bootsleft = 8;
                    bootsright = 8;
                    if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                    $('.popup_end').delay(1500).fadeIn();
                    }
                }
            },
            over: function(event, ui) { 
                if (ui.draggable.attr("id") == "snegostupy_right") {
                        $("#snegostupy_right").draggable({
                            start: function(event, ui) {
                                $("#snegostupy_right").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#snegostupy_right").addClass("shkaf");
                                $('.snegostupy_popup').delay(100).fadeIn();
                                $("#snegostupy_right, #snegostupy_left").draggable("disable");
                            }
                        })
                    }
                if (ui.draggable.attr("id") == "furboots_right") {
                        $("#furboots_right").draggable({
                           start: function(event, ui) {
                                $("#furboots_right").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#furboots_right").addClass("shkaf");
                                $('.furboots_popup').delay(100).fadeIn();
                                $("#furboots_right, #furboots_left").draggable("disable");
                            }
                        })
                    }
                if (ui.draggable.attr("id") == "deerboots_right") {
                        $("#deerboots_right").draggable({
                            start: function(event, ui) {
                                $("#deerboots_right").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#deerboots_right").addClass("shkaf");
                                $('.deerboots_popup').delay(100).fadeIn();
                                $("#deerboots_right, #deerboots_left").draggable("disable");
                            }
                        })
                    }
                if (ui.draggable.attr("id") == "chuni_right") {
                        $("#chuni_right").draggable({
                            start: function(event, ui) {
                                $("#chuni_right").removeClass("shkaf");
                                },
                            stop: function(event, ui) {
                                $("#chuni_right").addClass("shkaf");
                                $('.chuni_popup').delay(100).fadeIn();
                                $("#chuni_right, #chuni_left").draggable("disable");
                            }
                        })
                    }
            }
        });

                
        $('.close_btn').click(function() {
                    $('.popup').fadeOut();
                });
    
        /*if (mittensleft == 8 && mittensright == 8 && glovesleft == 8 && glovesright == 8 && bootsleft == 8 && bootsright == 8 && thermotop == 8 && thermolegs == 8 && fleecetop == 8 && fleecelegs == 8 && balaklava == 1 && shapka == 1 && ochki == 1 && kurtka == 1 && kombez == 1 && fonar == 1 && raket == 1) {
                        $('.popup_end').fadeIn(2500);
                    }*/
    
    // это чтобы попапы скрывались по нажатию вне попапа
    $(document).mouseup(function (e){ // событие клика по веб-документу
		    var div = $('[class$="_popup"]'); // тут указываем ID элемента
		    if (!div.is(e.target) // если клик был не по нашему блоку
		    && div.has(e.target).length === 0) { // и не по его дочерним элементам
			div.fadeOut(200); // скрываем его
		}
        });
    
    });