function startDownload() {

    let progress = 0;

    const bar = document.getElementById("bar");
    const percent = document.getElementById("percent");

    let interval = setInterval(() => {

        progress++;

        bar.style.width = progress + "%";
        percent.innerText = progress + "%";

        if(progress >= 100){
            clearInterval(interval);
            percent.innerText = "✅ Download Complete!";
        }

    }, 50);
}





