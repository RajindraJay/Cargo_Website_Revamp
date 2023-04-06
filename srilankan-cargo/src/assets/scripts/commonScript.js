$(document).ready(function(){
  new WOW().init();

    $(".yearpicker").yearpicker({
        startYear: new Date().getFullYear() - 20,
        endYear: new Date().getFullYear() + 1,
      });

      $('.social-share').socialSharingPlugin({

        // URL to share
        url: window.location.href,
      
        // get description from meta description tag
        description: $('meta[name=description]').attr('content'),
      
        // get title from title tag
        title: $('title').text(),
      
        enable: ['facebook', '<a href="https://www.jqueryscript.net/tags.php?/twitter/">twitter</a>', 'pinterest', 'linkedin', 'reddit', 'email', 'whatsapp']
        
      });

      var location=window.location.hash;
      if(location=='#appbanner'){
        var target = document.querySelector('.mobile-app-banner');
        window.scrollTo({
          top: target.offsetTop - (window.innerHeight - target.offsetHeight) / 2,
          behavior: 'smooth'
      });
        //document.querySelector(".mobile-app-banner").scrollIntoView();
      //   $('html, body').animate({
      //     scrollTop: $('.mobile-banner-lefts').offset().top
      // }, 1000);
      }else{
        
      }
})