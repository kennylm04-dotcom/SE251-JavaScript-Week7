
let nameRegex = /^[A-Za-z-]+$/;                              
let emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
let phoneRegex = /^\d{10}$/;                                 


function check(isGood, labelId, spanId, message) {
    if (isGood) {
        document.getElementById(spanId).innerHTML = ``;
        document.getElementById(labelId).className = "label";
    } else {
        document.getElementById(spanId).innerHTML = "* " + message;
        document.getElementById(labelId).className = "label-error";
    }
    return isGood;
}

function validateForm() {
    let fname = document.getElementById("first-name").value;
    let lname = document.getElementById("last-name").value;
    let email = document.getElementById("email").value;
    let confirm = document.getElementById("confirm-email").value;
    let phone = document.getElementById("phone").value;

    let ok1 = check(nameRegex.test(fname), "fn-label", "fn-error", "Please input a first name (no special characters).");
    let ok2 = check(nameRegex.test(lname), "ln-label", "ln-error", "Please input a last name (no special characters).");
    let ok3 = check(emailRegex.test(email), "email-label", "email-error", "Please input a valid email address.");
    let ok4 = check(email === confirm && confirm !== "", "confirm-label", "confirm-error", "Your email addresses must match.");
    let ok5 = check(phoneRegex.test(phone), "phone-label", "phone-error", "Phone number must be 10 digits (xxxxxxxxxx).");

    if (ok1 && ok2 && ok3 && ok4 && ok5) {
        document.getElementById("form").style.display = "none";

        let person = { fname: fname, lname: lname, email: email, phone: phone };

        let dashedPhone = person.phone.substring(0, 3) + "-" +
                          person.phone.substring(3, 6) + "-" +
                          person.phone.substring(6);

        document.getElementById("info").innerHTML =
            person.fname + " " + person.lname + "<br />" +
            person.email + "<br />" +
            dashedPhone;

        document.getElementById("confirmation").style.display = "block";
    }
}