
/* =========================================================
   ENVELOPE ELEMENTS
========================================================= */

const closeHead = document.getElementById("closeHead");
const openHead = document.getElementById("openHead");
const openEmpty = document.getElementById("openEmpty");
const paper = document.getElementById("paper");
const flowers = document.getElementById("flowers");

/* =========================================================
   ENVELOPE OPENING
========================================================= */

let opened = false;


if (closeHead) {

    closeHead.addEventListener("click", () => {

        /*
           Prevent the envelope from being
           opened multiple times.
        */

        if (opened) return;

        opened = true;


        /* -----------------------------------------
           Hide closed envelope
        ----------------------------------------- */

        closeHead.style.opacity = "0";


        /* -----------------------------------------
           Show opening envelope
        ----------------------------------------- */

        setTimeout(() => {

            if (openHead) {

                openHead.style.opacity = "1";

            }

        }, 400);


        /* -----------------------------------------
           Slide paper out
        ----------------------------------------- */

        setTimeout(() => {

            paper.classList.add("show");
            flowers.classList.add("show");

            if (openHead) {
                openHead.style.opacity = "0";
            }

            if (openEmpty) {
                openEmpty.style.opacity = "1";
            }

        }, 900);

        /* -----------------------------------------
           Enable page scrolling
        ----------------------------------------- */

        setTimeout(() => {

            document.body.style.overflowY = "auto";

        }, 2000);

    });

}
/* =========================================================
   IMAGE FADE-IN ON SCROLL
========================================================= */

const invitationImages =
    document.querySelectorAll(".invitation-image");


const imageObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.25
        }
    );


invitationImages.forEach((image) => {

    imageObserver.observe(image);

});


/* =====================================================
   DRESS CODE - OPEN / CLOSE
===================================================== */

const dresscodeFrame = document.getElementById("dresscodeFrame");

if (dresscodeFrame) {

    function toggleDresscode() {
        dresscodeFrame.classList.toggle("open");
    }

    // Open or close when tapped
    dresscodeFrame.addEventListener("click", toggleDresscode);

    // Also support keyboard interaction
    dresscodeFrame.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleDresscode();
        }
    });

}


/* =========================================================
   COUNTDOWN
========================================================= */

/*
   Change this date to your actual wedding date.

   Format:

   YYYY-MM-DDTHH:MM:SS

*/

const eventDate =
    new Date(
        "2027-01-30T00:00:00"
    ).getTime();


function updateCountdown() {

    const now =
        new Date().getTime();


    const distance =
        eventDate - now;


    const daysElement =
        document.getElementById("days");


    const hoursElement =
        document.getElementById("hours");


    const minutesElement =
        document.getElementById("minutes");


    const secondsElement =
        document.getElementById("seconds");


    /*
       Make sure the countdown elements
       actually exist before updating them.
    */

    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {

        return;

    }


    /* -----------------------------------------
       Event has passed
    ----------------------------------------- */

    if (distance <= 0) {

        daysElement.innerText = "00";

        hoursElement.innerText = "00";

        minutesElement.innerText = "00";

        secondsElement.innerText = "00";

        return;

    }


    /* -----------------------------------------
       Calculate remaining time
    ----------------------------------------- */

    const days =
        Math.floor(
            distance /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                distance /
                (1000 * 60 * 60)
            ) % 24
        );


    const minutes =
        Math.floor(
            (
                distance /
                (1000 * 60)
            ) % 60
        );


    const seconds =
        Math.floor(
            (
                distance /
                1000
            ) % 60
        );


    /* -----------------------------------------
       Display countdown
    ----------------------------------------- */

    daysElement.innerText =
        String(days).padStart(2, "0");


    hoursElement.innerText =
        String(hours).padStart(2, "0");


    minutesElement.innerText =
        String(minutes).padStart(2, "0");


    secondsElement.innerText =
        String(seconds).padStart(2, "0");

}


/*
   Update immediately.
*/

updateCountdown();


/*
   Update every second.
*/

setInterval(
    updateCountdown,
    1000
);


/* =========================================================
   RSVP POPUP
========================================================= */

let rsvpShown = false;


/* =========================================================
   AUTO-SHOW RSVP AT BOTTOM
========================================================= */

window.addEventListener(
    "scroll",
    () => {

        const scrollTop =
            window.scrollY;


        const windowHeight =
            window.innerHeight;


        const fullHeight =
            document.documentElement
                .scrollHeight;


        /*
           Check whether the user has
           reached the bottom.
        */

        if (
            !rsvpShown &&
            scrollTop + windowHeight >=
            fullHeight - 10
        ) {

            const popup =
                document.getElementById(
                    "rsvpPopup"
                );


            if (popup) {

                popup.classList.add(
                    "active"
                );

                rsvpShown = true;

            }

        }

    },
    {
        passive: true
    }
);


/* =========================================================
   OPEN RSVP POPUP
========================================================= */

function openRsvpPopup() {

    const popup =
        document.getElementById(
            "rsvpPopup"
        );


    if (popup) {

        popup.classList.add(
            "active"
        );

    }

}


/* =========================================================
   CLOSE RSVP POPUP
========================================================= */

function closePopup() {

    const popup =
        document.getElementById(
            "rsvpPopup"
        );


    if (popup) {

        popup.classList.remove(
            "active"
        );

    }

}


/* =========================================================
   RSVP SUBMIT
========================================================= */

const submitBtn =
    document.querySelector(
        ".submit-btn"
    );


if (submitBtn) {

    submitBtn.addEventListener(
        "click",
        () => {


            /* -----------------------------------------
               Get form values
            ----------------------------------------- */

            const name =
                document.getElementById(
                    "nameInput"
                ).value.trim();


            const attendees =
                document.getElementById(
                    "attendeesInput"
                ).value;


            const wish =
                document.getElementById(
                    "wishBox"
                ).value.trim();


            /* -----------------------------------------
               Get attendance selection
            ----------------------------------------- */

            const attendance =
                document.querySelector(
                    'input[name="attend"]:checked'
                );


            /* -----------------------------------------
               Console output
            ----------------------------------------- */

            console.log(
                "Name:",
                name
            );


            console.log(
                "Attendance:",
                attendance
                    ? attendance.value
                    : "Not selected"
            );


            console.log(
                "Attendees:",
                attendees
            );


            console.log(
                "Wish:",
                wish
            );


            /* -----------------------------------------
               Thank user
            ----------------------------------------- */

            alert(
                "Thank you for your RSVP 💕"
            );


            /* -----------------------------------------
               Clear form
            ----------------------------------------- */

            const nameInput =
                document.getElementById(
                    "nameInput"
                );


            const attendeesInput =
                document.getElementById(
                    "attendeesInput"
                );


            const wishBox =
                document.getElementById(
                    "wishBox"
                );


            if (nameInput) {

                nameInput.value = "";

            }


            if (attendeesInput) {

                attendeesInput.value = "";

            }


            if (wishBox) {

                wishBox.value = "";

            }


            /* -----------------------------------------
               Clear radio buttons
            ----------------------------------------- */

            document
                .querySelectorAll(
                    'input[name="attend"]'
                )
                .forEach(
                    radio => {

                        radio.checked = false;

                    }
                );

        }
    );

}


/* =========================================================
   AUTO-EXPAND TEXTAREA
========================================================= */

const textarea =
    document.getElementById(
        "wishBox"
    );


if (textarea) {

    textarea.addEventListener(
        "input",
        () => {


            /*
               Reset height first so
               it can shrink when text
               is deleted.
            */

            textarea.style.height =
                "auto";


            /*
               Expand to fit content.
            */

            textarea.style.height =
                textarea.scrollHeight +
                "px";

        }
    );

}


/* Show navigation buttons only at page bottom */

function checkPageBottom() {
    const scrollPosition =
        window.scrollY + window.innerHeight;

    const pageHeight =
        document.documentElement.scrollHeight;

    const isAtBottom =
        scrollPosition >= pageHeight - 10;

    document.body.classList.toggle(
        "at-page-bottom",
        isAtBottom
    );
}

window.addEventListener("scroll", checkPageBottom, {
    passive: true
});

window.addEventListener("resize", checkPageBottom);

window.addEventListener("load", checkPageBottom);

checkPageBottom();


/* ================= INFO POPUP FUNCTIONS ================= */

function openInfoPopup(popupId) {
    const popup = document.getElementById(popupId);

    if (popup) {
        popup.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeInfoPopup(popupId) {
    const popup = document.getElementById(popupId);

    if (popup) {
        popup.classList.remove("active");
    }

    // Keep scrolling locked if another info popup is still open.
    const anotherPopupOpen = document.querySelector(".info-popup.active");

    if (!anotherPopupOpen) {
        document.body.style.overflow = "";
    }
}

function closeInfoPopupOutside(event, popupId) {
    if (event.target.id === popupId) {
        closeInfoPopup(popupId);
    }
}

// Close an info popup with the Escape key.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".info-popup.active").forEach(function (popup) {
            closeInfoPopup(popup.id);
        });
    }
});


