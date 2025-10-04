$(function() {
    var $sf = $(".sf");
    $("form").on('submit', function(e) {
        e.preventDefault();
        var $uname = $("input#uname").val();
        var $pword = $("input#pword").val();
        if ($uname === "hiima1234134" && $pword === "jonahsayshi") {
            $sf.html('<p>You are logged in!</p>');
        } else {
            $sf.html('<p>That login does not exist.</p>');
        }
    });
});