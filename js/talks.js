/*
Talks Functions
 */

$(document).ready(function () {

    n_talks = 33;
    showTalksInfo(n_talks);

});

function showTalksInfo(talks = -1) {

    sessionStorage.setItem("talks_edition", talks);

    switch (talks) {
        case 1:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("1st Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_1.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 2:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("2nd Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_2.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 3:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("3rd Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_3.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 4:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("4th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_4.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 5:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("5th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_5.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 6:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("6th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_6.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 7:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("7th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_7.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 8:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("8th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_8.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 9:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("9th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_9.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 10:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("10th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_10.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 11:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("11th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_11.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;
        case 12:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("12th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_12.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 13:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("13th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_13.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 14:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("14th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_14.png" alt="... " />`); // TODO: fix poster
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 15:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("15th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_15.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 16:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("16th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_16.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 17:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("17th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_17.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 18:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("18th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_18.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 19:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("19th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_19.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 20:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("20th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_20.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 21:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("21st Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_21.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 22:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("22nd Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_22.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 23:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("23rd Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_23.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 24:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("24th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_24.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 25:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("25th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_25.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 26:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("26th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_26.png" alt="... " />`); // TODO: fix poster
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 27:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("27th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_27.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 28:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("28th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_28.png" alt="... " />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;


        case 29:
        case 30:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text(talks + "th Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_${talks}.png" alt="LASIGE Talks ${talks}th Edition poster" />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 31:
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text("31st Edition");
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_${talks}.png" alt="LASIGE Talks ${talks}th Edition poster" />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        case 32:
        case 33:
            const edition = talks === 32 ? "32nd Edition" : "33rd Edition";
            $("#talks_title").text("LASIGE Talks");
            $("#talks_subtitle").text(edition);
            $("#talks_poster").html(`<img width="100%" margin="0" src="assets/img/events/Talks/talks_${talks}.png" alt="LASIGE Talks ${edition} poster" />`);
            $("#talks_form").text("");
            $("#talks_form").attr("href", "");
            break;

        default:
            break;

    }

}
