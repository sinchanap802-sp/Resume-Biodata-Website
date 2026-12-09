// Wait until the HTML document is ready
$(document).ready(function () {

    // Display the current year in the footer
    $("#year").text(new Date().getFullYear());

    // Add hover effect to navigation links
    $("nav a").hover(
        function () {
            $(this).css("color", "#fbbf24");
        },
        function () {
            if (!$(this).hasClass("active")) {
                $(this).css("color", "white");
            }
        }
    );

    // Smooth scrolling for links within the same page
    $('a[href^="#"]').on("click", function (event) {
        let target = $(this.getAttribute("href"));

        if (target.length) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: target.offset().top
            }, 500);
        }
    });

});

// Print or save Resume / Bio-data as PDF
function printPage() {
    window.print();
}