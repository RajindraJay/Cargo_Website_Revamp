$(document).ready(function(){
  

    $(".yearpicker").yearpicker({
        startYear: new Date().getFullYear() - 20,
        endYear: new Date().getFullYear() + 1,
      });
})