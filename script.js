function gameInfo(game) {

    alert(
        "🎮 " + game +
        "\n\nبه‌زودی صفحه اختصاصی این بازی اضافه می‌شود!"
    );

}


function videoMessage() {

    alert(
        "📺 بخش ویدیو آماده است!\n\n" +
        "بعداً می‌توانیم ویدیوهای آپارات یا یوتیوبت را اینجا قرار دهیم."
    );

}


/* جستجوی بازی‌ها */

const search = document.getElementById("search");

search.addEventListener("input", function () {

    const text = search.value.toLowerCase();

    const games = document.querySelectorAll(".game");

    games.forEach(function (game) {

        const name =
            game.querySelector("h3").textContent.toLowerCase();

        if (name.includes(text)) {

            game.style.display = "block";

        } else {

            game.style.display = "none";

        }

    });

});