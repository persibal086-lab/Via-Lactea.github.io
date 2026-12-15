(() => {
    const closeMessage = "via-lactea-close-extra";

    if (window.self !== window.top) {
        document.addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) return;
            const homeLink = event.target.closest("a[data-home-link]");
            if (!homeLink) return;

            event.preventDefault();
            window.parent.postMessage(closeMessage, "*");
        });
        return;
    }

    const homeContent = document.getElementById("home-content");
    const extraFrame = document.getElementById("extra-frame");
    if (!homeContent || !extraFrame) return;

    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        const folderLink = event.target.closest("a.folder");
        if (!folderLink || folderLink.target !== extraFrame.name) return;

        homeContent.hidden = true;
        extraFrame.hidden = false;
    });

    window.addEventListener("message", (event) => {
        if (event.source !== extraFrame.contentWindow || event.data !== closeMessage) return;

        extraFrame.hidden = true;
        homeContent.hidden = false;
        document.getElementById("extra-button").focus();
    });
})();
