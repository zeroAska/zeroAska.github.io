$(document).ready(function() {
    $('a.abstract').click(function() {
        $(this).parent().parent().find(".abstract.hidden").toggleClass('open');
    });
    $('a.bibtex').click(function() {
        $(this).parent().parent().find(".bibtex.hidden").toggleClass('open');
    });
    $('a').removeClass('waves-effect waves-light');
    $('a.lang-link').click(function() {
        try {
            localStorage.setItem('preferred-lang', $(this).data('set-lang'));
        } catch (e) {}
    });
});
