$(function() {
    var $sf = $(".sf");
    $("form").on('submit', function(e) {
        e.preventDefault();
        var $pword = $("input#pword").val();
        var $cPword = $("input#pword_c").val();
        if ($pword === $cPword) {
            const data = {
                "uname": $("input#uname").val(),
                "pword": $pword,
                "email": $("input#email").val()
            };
            $.post("http://localhost:3000/api/register", data)
                .done(function(response) {
                    $sf.html('<p style="color: green;">' + response.message + '</p>');
                })
                .fail(function(xhr) {
                    let errorMessage = 'Registration failed due to a server error.';
                    // Check if the response contains a custom message (e.g., from 409 Conflict)
                    if (xhr.responseJSON && xhr.responseJSON.message) {
                        errorMessage = xhr.responseJSON.message;
                    } else if (xhr.statusText) {
                        errorMessage = 'Registration failed: ' + xhr.statusText;
                    }
                    $sf.html('<p style="color: red;">' + errorMessage + '</p>');
                });
        } else {
            $sf.html('<p style="color: red;">Error: Passwords do not match!</p>');
        }
    });
});