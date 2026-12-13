/*
    MAIN SCRIPT
    Contains:
    1. Dark Mode Feature (DOM & CSS Modification + Web API)
    2. jQuery UI Integration (Widgets)
*/

(function($) {

	var $window = $(window),
		$body = $('body'),
		$header = $('#header'),
		$footer = $('#footer'),
		$main = $('#main'),
		settings = {

			// Parallax background effect?
				parallax: true,

			// Parallax factor (lower = more intense, higher = less intense).
				parallaxFactor: 20

		};

	// Breakpoints.
		breakpoints({
			xlarge:  [ '1281px',  '1800px' ],
			large:   [ '981px',   '1280px' ],
			medium:  [ '737px',   '980px'  ],
			small:   [ '481px',   '736px'  ],
			xsmall:  [ null,      '480px'  ],
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Touch?
		if (browser.mobile) {

			// Turn on touch mode.
				$body.addClass('is-touch');

			// Height fix (mostly for iOS).
				window.setTimeout(function() {
					$window.scrollTop($window.scrollTop() + 1);
				}, 0);

		}

	// Footer.
		breakpoints.on('<=medium', function() {
			$footer.insertAfter($main);
		});

		breakpoints.on('>medium', function() {
			$footer.appendTo($header);
		});

	// Header.

		// Parallax background.

			// Disable parallax on IE (smooth scrolling is jerky), and on mobile platforms (= better performance).
				if (browser.name == 'ie'
				||	browser.mobile)
					settings.parallax = false;

			if (settings.parallax) {

				breakpoints.on('<=medium', function() {

					$window.off('scroll.strata_parallax');
					$header.css('background-position', '');

				});

				breakpoints.on('>medium', function() {

					$header.css('background-position', 'left 0px');

					$window.on('scroll.strata_parallax', function() {
						$header.css('background-position', 'left ' + (-1 * (parseInt($window.scrollTop()) / settings.parallaxFactor)) + 'px');
					});

				});

				$window.on('load', function() {
					$window.triggerHandler('scroll');
				});

			}

	// Main Sections: Two.

		// Lightbox gallery.
			$window.on('load', function() {

			$('#two').poptrox({
				caption: function($a) { return $a.next('h3').text(); },
				overlayColor: '#2c2c2c',
				overlayOpacity: 0.85,
				popupCloserText: '',
				popupLoaderText: '',
				selector: '.work-item a.image',
				usePopupCaption: true,
				usePopupDefaultStyling: false,
				usePopupEasyClose: true,
				usePopupNav: true,
				windowMargin: (breakpoints.active('<=small') ? 10 : 50)
			});			});

})(jQuery);

/* =========================================
   DARK MODE SCRIPT
   Meets requirements: Web API (localStorage), DOM manipulation, CSS mod
   ========================================= */

(function() {
    // 1. CREATE THE BUTTON (Requirement: Modify document structure / Nodes)
    var btn = document.createElement("button");
    btn.id = "toggle-theme-btn";
    btn.innerText = "Dark Mode"; 
    document.body.appendChild(btn); // Add it to the body

    // 2. FUNCTION TO ENABLE DARK MODE
    function enableDarkMode() {
        document.body.classList.add("dark-mode");
        btn.innerText = "Light mode"; // Change button text
        localStorage.setItem("theme", "dark"); // Save to storage (Web API)
    }

    // 3. FUNCTION TO DISABLE DARK MODE
    function disableDarkMode() {
        document.body.classList.remove("dark-mode");
        btn.innerText = "Dark Mode";
        localStorage.setItem("theme", "light"); // Save to storage (Web API)
    }

    // 4. CHECK ON PAGE LOAD (Requirement: Web API)
    // If user previously chose dark mode, enable it
    if (localStorage.getItem("theme") === "dark") {
        enableDarkMode();
    }

    // 5. CLICK EVENT (Interaction)
    btn.addEventListener("click", function() {
        // If it has the class, remove it; otherwise, add it
        if (document.body.classList.contains("dark-mode")) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });

})();

/* =========================================
   SCRIPT MODAL "LEARN MORE"
   jQuery UI Dialog Integration
   ========================================= */

$(document).ready(function() {
    // Initialize jQuery UI datepicker
    $("#datepicker").datepicker({
        dateFormat: "dd/mm/yy",
        minDate: 0, // Don't allow past dates
        changeMonth: true,
        changeYear: true
    });

    // Initialize jQuery UI dialog for "About Me"
    $("#about-modal").dialog({
        autoOpen: false,
        modal: true,
        width: 500,
        position: { my: "center", at: "center top+80", of: window },
        buttons: {
            "Close": function() {
                $(this).dialog("close");
            }
        },
        open: function() {
            var dialog = $(this).dialog("widget");
            var windowWidth = $(window).width();
            
            if (windowWidth < 600) {
                dialog.css({
                    "width": "90%",
                    "max-width": "500px"
                });
            }
            
            // Reposition after resizing
            setTimeout(function() {
                dialog.position({
                    my: "center",
                    at: "center",
                    of: window,
                    collision: "fit"
                });
            }, 50);
        }
    });

    // Click event for "Learn More" button
    $("#learn-more-btn").on("click", function(e) {
        e.preventDefault();
        $("#about-modal").dialog("open");
    });

    // Initialize jQuery UI dialog for "Full Portfolio"
    $("#gallery-modal").dialog({
        autoOpen: false,
        modal: true,
        width: 850,
        maxHeight: 600,
        position: { my: "center", at: "center top+80", of: window },
        buttons: {
            "Close Gallery": function() {
                $(this).dialog("close");
            }
        },
        open: function() {
            var dialog = $(this).dialog("widget");
            var windowWidth = $(window).width();
            var windowHeight = $(window).height();
            
            // Adjust size according to screen
            if (windowWidth < 900) {
                dialog.css({
                    "width": "95%",
                    "max-width": "850px"
                });
            }
            
            if (windowHeight < 700) {
                dialog.css("max-height", (windowHeight * 0.85) + "px");
            }
            
            // Reposition after resizing
            setTimeout(function() {
                dialog.position({
                    my: "center",
                    at: "center",
                    of: window,
                    collision: "fit"
                });
            }, 50);
        }
    });

    // Click event for "Full Portfolio" button
    $("#full-portfolio-btn").on("click", function(e) {
        e.preventDefault();
        $("#gallery-modal").dialog("open");
    });

    // Contact form: the site is static (GitHub Pages), so there is no server to receive it.
    // Instead of silently reloading the page, show the GET request the form would send.
    $("#contact-form").on("submit", function(e) {
        e.preventDefault();
        var query = $(this).serialize();
        var preview = $("<div>").attr("title", "Thanks for your message!");
        $("<p>").text("This portfolio is a static site, so the form has no backend. " +
            "It would send this HTTP GET request:").appendTo(preview);
        $("<code>").css({ "word-break": "break-all", "display": "block" })
            .text("GET ?" + query).appendTo(preview);
        $("<p>").css("margin-top", "1em")
            .text("Please contact me by email or on social media instead.").appendTo(preview);
        preview.dialog({
            modal: true,
            width: Math.min($(window).width() * 0.95, 500),
            buttons: {
                "Close": function() {
                    $(this).dialog("close");
                    $(this).remove();
                }
            }
        });
    });

    // Make gallery images clickable to view them large
    $(document).on("click", ".gallery-item img", function() {
        var imgSrc = $(this).attr("src");
        var imgAlt = $(this).attr("alt");
        var windowWidth = $(window).width();
        var windowHeight = $(window).height();
        
        // Create a temporary modal for the large image
        var imageModal = $("<div>").attr("title", imgAlt).css({
            "text-align": "center",
            "display": "flex",
            "align-items": "center",
            "justify-content": "center",
            "padding": "0"
        }).html(
            '<img src="' + imgSrc + '" style="width:auto; height:auto; max-height:' + (windowHeight * 0.7) + 'px; max-width:100%; object-fit:contain;">'
        );
        
        imageModal.dialog({
            modal: true,
            width: (windowWidth < 900 ? windowWidth * 0.95 : 900),
            height: (windowHeight < 700 ? windowHeight * 0.85 : 550),
            position: { my: "center", at: "center top+80", of: window },
            buttons: {
                "Close": function() {
                    $(this).dialog("close");
                    $(this).remove(); // Remove the temporary modal
                }
            }
        });
    });
});
