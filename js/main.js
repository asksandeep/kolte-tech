

/*******************************************************************************************/

new WOW().init();

/*******************************************************************************************/


function slider(flag, num) {
  var current = $(".item.current"),
      next,
      index;
  if (!flag) {
    next = current.is(":last-child") ? $(".item").first() : current.next();
    index = next.index();
  } else if (flag === 'dot') {
    next = $(".item").eq(num);
    index = num;
  } else {
    next = current.is(":first-child") ? $(".item").last() : current.prev();
    index = next.index();
  }
  next.addClass("current");
  current.removeClass("current");
  $(".dot").eq(index).addClass("current").siblings().removeClass("current");
}
var setSlider = setInterval(slider, 5000);



/*******************************************************************************************/


$('.count').each(function () {
    $(this).prop('Counter',0).animate({
        Counter: $(this).text()
    }, {
        duration: 4000,
        easing: 'swing',
        step: function (now) {
            $(this).text(Math.ceil(now));
        }
    });
});


/*******************************************************************************************/

$(function(){
    $('.menu-toggle, nav.mobilemenu a').on('click',function(){
        $('nav.mobilemenu').toggleClass('open');
        $('main').toggleClass('back').toggleClass("blur");
 
    });
});


/*******************************************************************************************/


$('.services').owlCarousel({
        loop: true,
        margin: 10,
        nav: true,
        navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 1
            },
            1000: {
                items: 1
            }
        }
})


$('.servicesmobile').owlCarousel({
        loop: true,
        margin:0,
       // nav: true,
       autoplay:true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            800: {
                items: 3
            },
            1000: {
                items: 1
            }
        }
})




/*******************************************************************************************/



$('.hometestimonials').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        autoplay:true,
       // nav: true,
       navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 1
            },
            1000: {
                items: 1
            },
            1200: {
                items: 2
            }
        }
})


/*******************************************************************************************/



$('.innerPgtestimonials').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        autoplay:true,
        navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
       // nav: true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 1
            },
            1000: {
                items: 1
            }
        }
})



/*******************************************************************************************/



$('.testimonial3').owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        autoplay:true,
        navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
       // nav: true,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 1
            },
            800: {
                items: 2
            },
            1000: {
                items: 2
            }
            ,
            1200: {
                items: 3
            }
        }
})



/*******************************************************************************************/


$('.solution').owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        autoplay:true,
        navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            800: {
                items: 3
            },
            1000: {
                items:4
            }
        }
})


/*******************************************************************************************/


$('.team').owlCarousel({
        loop: true,
        margin: 15,
        nav: false,
        autoplay:true,
        responsive: {
            0: {
                items: 2
            },
            600: {
                items: 3
            },
            800: {
                items: 4
            },
            1000: {
                items:5
            }
        }
})


/*******************************************************************************************/


$('.casestudies').owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        autoplay:true,
        navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            800: {
                items: 3
            },
            1000: {
                items:4
            }
        }
})



/*******************************************************************************************/


$('.portfolio').owlCarousel({
        loop: true,
        margin: 0,
        nav: true,
        autoplay:true,
        navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            800: {
                items: 2
            },
            1000: {
                items:2
            }
        }
})




/*******************************************************************************************/



$('.portfolioarea').owlCarousel({
    center: true,
    items:2,
    loop:true,
    margin:10,
    navText : ["<i class='fa fa-chevron-left'></i>","<i class='fa fa-chevron-right'></i>"],
    responsive:{
        600:{
            items:3
        }
    }
});



/*******************************************************************************************/


$(document).ready(function(){
  $('.portfolio-tile').isotope(function(){
      itemSelector:'.item'
    });



  $('.portfolio-menu ul li').click(function(){
    $('.portfolio-menu ul li').removeClass('active');
    $(this).addClass('active');


    var selector = $(this).attr('data-filter');
      $('.portfolio-tile').isotope({
        filter: selector
      })
      return false;
  });
});


/*******************************************************************************************/

 $(".masonarygrid").imagesLoaded(function() {
    $(".masonarygrid").masonry({
      itemSelector: ".grid-item"
    });
  });


/*******************************************************************************************/



