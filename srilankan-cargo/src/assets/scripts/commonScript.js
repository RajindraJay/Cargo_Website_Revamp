$(document).ready(function(){
    console.log("common script working");
    $(".yearpicker").yearpicker({
        startYear: new Date().getFullYear() - 10,
        endYear: new Date().getFullYear() + 10,
      });
})