(() => {
    const base = "https://fantosy1338.github.io/panda_mafia/";
    $.getScript(base + "HackTimer.readable.js")
        .done(() => {
            $.getScript(base + "bot.readable.js")
                .fail((_, status, error) => console.error("Panda: bot.readable.js", status, error));
        })
        .fail((_, status, error) => console.error("Panda: HackTimer.readable.js", status, error));
})();
