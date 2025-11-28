// Capital Spark - Main JavaScript File
const $ = require("jquery") // Declare the $ variable before using it

$(document).ready(() => {
  // =============================================
  // NAVBAR SCROLL EFFECT
  // =============================================
  $(window).on("scroll", () => {
    var scrollTop = $(window).scrollTop()
    if (scrollTop > 100) {
      $(".cs-header").addClass("cs-header-scrolled")
    } else {
      $(".cs-header").removeClass("cs-header-scrolled")
    }
  })

  // =============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // =============================================
  $('a[href*="#"]')
    .not('[href="#"]')
    .not('[href="#0"]')
    .on("click", function (event) {
      if (
        location.pathname.replace(/^\//, "") === this.pathname.replace(/^\//, "") &&
        location.hostname === this.hostname
      ) {
        var target = $(this.hash)
        target = target.length ? target : $("[name=" + this.hash.slice(1) + "]")
        if (target.length) {
          event.preventDefault()
          $("html, body").animate(
            {
              scrollTop: target.offset().top - 80,
            },
            800,
          )
        }
      }
    })

  // =============================================
  // FORM VALIDATION
  // =============================================
  $(".cs-contact-form").on("submit", function (e) {
    e.preventDefault()

    var isValid = true
    var formData = {}

    $(this)
      .find(".cs-form-input")
      .each(function () {
        var $input = $(this)
        var value = $input.val().trim()
        var placeholder = $input.attr("placeholder")

        if (value === "") {
          isValid = false
          $input.addClass("cs-input-error")
        } else {
          $input.removeClass("cs-input-error")
          formData[placeholder] = value
        }
      })

    if (isValid) {
      // Show success message
      showNotification("Thank you! We will contact you soon.", "success")
      $(this)[0].reset()
    } else {
      showNotification("Please fill in all required fields.", "error")
    }
  })

  // Remove error class on input focus
  $(".cs-form-input").on("focus", function () {
    $(this).removeClass("cs-input-error")
  })

  // =============================================
  // NOTIFICATION FUNCTION
  // =============================================
  function showNotification(message, type) {
    var bgColor = type === "success" ? "#059669" : "#dc2626"

    var $notification = $('<div class="cs-notification"></div>').text(message).css({
      position: "fixed",
      top: "20px",
      right: "20px",
      background: bgColor,
      color: "#fff",
      padding: "15px 25px",
      "border-radius": "10px",
      "font-size": "14px",
      "font-weight": "400",
      "z-index": "9999",
      "box-shadow": "0 5px 20px rgba(0,0,0,0.2)",
      opacity: "0",
      transform: "translateY(-20px)",
      transition: "all 0.3s ease",
    })

    $("body").append($notification)

    setTimeout(() => {
      $notification.css({
        opacity: "1",
        transform: "translateY(0)",
      })
    }, 100)

    setTimeout(() => {
      $notification.css({
        opacity: "0",
        transform: "translateY(-20px)",
      })
      setTimeout(() => {
        $notification.remove()
      }, 300)
    }, 3000)
  }

  // =============================================
  // COUNTER ANIMATION
  // =============================================
  var counted = false

  function animateCounters() {
    if (counted) return

    var statsSection = $(".cs-stats")
    if (statsSection.length === 0) return

    var sectionTop = statsSection.offset().top
    var windowBottom = $(window).scrollTop() + $(window).height()

    if (windowBottom > sectionTop + 100) {
      counted = true

      $(".cs-stat-value").each(function () {
        var $this = $(this)
        var text = $this.text()

        // Check if it contains a number
        var match = text.match(/(\d+)/)
        if (match) {
          var targetNum = Number.parseInt(match[1])
          var suffix = text.replace(/[\d,]+/, "")

          $({ countNum: 0 }).animate(
            { countNum: targetNum },
            {
              duration: 2000,
              easing: "swing",
              step: function () {
                var formatted = Math.floor(this.countNum).toLocaleString()
                $this.text(formatted + suffix)
              },
              complete: () => {
                var formatted = targetNum.toLocaleString()
                $this.text(formatted + suffix)
              },
            },
          )
        }
      })
    }
  }

  $(window).on("scroll", animateCounters)
  animateCounters()

  // =============================================
  // CARDS HOVER EFFECT
  // =============================================
  $(".cs-funding-card, .cs-service-card, .cs-blog-card, .cs-blog-card-full")
    .on("mouseenter", function () {
      $(this).addClass("cs-card-hovered")
    })
    .on("mouseleave", function () {
      $(this).removeClass("cs-card-hovered")
    })

  // =============================================
  // MOBILE MENU CLOSE ON LINK CLICK
  // =============================================
  $(".cs-nav-link").on("click", () => {
    if ($(window).width() < 992) {
      $(".navbar-collapse").collapse("hide")
    }
  })

  // =============================================
  // DROPDOWN HOVER ON DESKTOP
  // =============================================
  if ($(window).width() >= 992) {
    $(".nav-item.dropdown")
      .on("mouseenter", function () {
        $(this).find(".dropdown-menu").addClass("show")
      })
      .on("mouseleave", function () {
        $(this).find(".dropdown-menu").removeClass("show")
      })
  }

  // =============================================
  // LAZY LOADING IMAGES
  // =============================================
  if ("IntersectionObserver" in window) {
    var lazyImages = document.querySelectorAll("img[data-src]")

    var imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          var img = entry.target
          img.src = img.dataset.src
          img.removeAttribute("data-src")
          imageObserver.unobserve(img)
        }
      })
    })

    lazyImages.forEach((img) => {
      imageObserver.observe(img)
    })
  }

  // =============================================
  // SCROLL TO TOP ON PAGE LOAD
  // =============================================
  if (window.location.hash === "") {
    window.scrollTo(0, 0)
  }

  // =============================================
  // ADD SCROLL ANIMATION CLASS
  // =============================================
  function revealOnScroll() {
    var windowHeight = $(window).height()
    var scrollTop = $(window).scrollTop()

    $(".cs-funding-card, .cs-service-card, .cs-mv-card, .cs-why-card, .cs-blog-card-full").each(function () {
      var elementTop = $(this).offset().top

      if (scrollTop + windowHeight > elementTop + 50) {
        $(this).addClass("cs-revealed")
      }
    })
  }

  $(window).on("scroll", revealOnScroll)
  revealOnScroll()

  // =============================================
  // WHATSAPP FLOATING BUTTON PULSE
  // =============================================
  setInterval(() => {
    $(".cs-float-whatsapp").addClass("cs-pulse")
    setTimeout(() => {
      $(".cs-float-whatsapp").removeClass("cs-pulse")
    }, 1000)
  }, 3000)
})

// =============================================
// ADD CSS FOR DYNAMIC EFFECTS
// =============================================
var dynamicStyles = document.createElement("style")
dynamicStyles.textContent = `
    .cs-header-scrolled {
        background: rgba(17, 24, 39, 0.95) !important;
        backdrop-filter: blur(10px);
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
    }
    
    .cs-input-error {
        border-color: #dc2626 !important;
    }
    
    .cs-revealed {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .cs-pulse {
        animation: pulse 1s ease;
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.1);
        }
    }
`
document.head.appendChild(dynamicStyles)
