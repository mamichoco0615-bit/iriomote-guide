// main.js
(() => {


    // ハンバーガーメニュー（jQueryなし）
    const hamburger = document.querySelector(".hamburger");
    const headerEl = document.getElementById("header");
    const navLinks = document.querySelectorAll("#nav a");

    hamburger?.addEventListener("click", () => {
        headerEl.classList.toggle("open");
    });

    // メニュー内リンク押したら閉じる
    navLinks.forEach((a) => {
        a.addEventListener("click", () => {
            headerEl.classList.remove("open");
        });
    });

    // LINEリンクボタントップとフッターで消える

    // フッターに当たったらCTAを隠す（超シンプル版）
    const cta = document.querySelector(".floating-cta");
    const footer = document.querySelector("#footer");

    window.addEventListener("scroll", () => {
        if (!cta || !footer) return;

        const footerTop = footer.getBoundingClientRect().top;

        if (footerTop < window.innerHeight) {
            cta.style.display = "none";
        } else {
            cta.style.display = "flex";
        }
    });

    document.addEventListener("DOMContentLoaded", function () {
        const mvText = document.querySelector(".mainvisual .text");

        if (mvText) {
            mvText.classList.add("is-active");
        }
    });

    $(function () {
        $(".pickup-section").each(function () {
         const $section = $(this);
         const $slider = $section.find(".pickup-slider");
         const $prev = $section.find(".slider-arrow.prev");
         const $next = $section.find(".slider-arrow.next");

          $slider.slick({
            arrows: true,
            prevArrow: $prev,
            nextArrow: $next,
            dots: false,
            infinite: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            speed: 600,
            responsive: [
           {
             breakpoint: 1024,
             settings: {
              slidesToShow: 2
             }
           },
           {
             breakpoint: 767,
             settings: {
             slidesToShow: 1
            }
           }
           ]
            });
        });
    });

   // TOPボタン取得
 const topBtn = document.querySelector(".to-top");

 // スクロールで表示
    window.addEventListener("scroll", () => {

      if(window.scrollY > 300){
         topBtn.classList.add("show");
          }else{
         topBtn.classList.remove("show");
       } 

    });

  // クリックで上へ戻る
   topBtn.addEventListener("click", (e) => {
      e.preventDefault();

       window.scrollTo({
        top: 0,
        behavior: "smooth"
        });

    });

})();

