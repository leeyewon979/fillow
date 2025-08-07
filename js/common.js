$(function() {
    var hamburgerBtn = $('.header__hamburger'),
        navSlide     = $('#nav__slide'),
        storeBtn     = $('.nav__store > .title'),
        dropdown     = $('.nav__store > .dropdown'),
        mainText     = $('#main_text');
  
    // --- nav slide ---
    hamburgerBtn.on('click', function(e) {
      e.stopPropagation();
      navSlide.toggleClass('active');
    });
  
    navSlide.on('click', function(e) {
      e.stopPropagation();
    });
  
    $(document).on('click', function() {
      navSlide.removeClass('active');
    });
  
    // --- dropdown menu ---
    storeBtn.on('click', function(e) {
      e.preventDefault();
      dropdown.toggleClass('active');
    });
  
    // --- URL 파라미터 읽어서 main_text 변경 ---
    var params    = new URLSearchParams(window.location.search);
    var menuValue = params.get('menu') || '';
    mainText.html(menuValue);
});