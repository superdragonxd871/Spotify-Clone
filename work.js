console.log("lets see is code is working or not")

let songs;

let currentsong = new Audio();

let currentfolder;

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}


async function getsongs(folder) {
    currentfolder = folder;
    let a = await fetch(`/${folder}/`)
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1])
        }
    }


    let songul = document.querySelector(".songlist").getElementsByTagName("ul")[0];
    songul.innerHTML = ""
    for (const song of songs) {
        songul.innerHTML = songul.innerHTML + `<li> <img style="filter: invert(1);" src="music.svg" alt="">
                            <div class="songinfo">
                                <div>${song} </div>
                                <div>Sourabh</div>
                            </div>
                            <div class="playnow">
                                <span>Play Now</span>
                                <img " src="play-circle-stroke-rounded.svg" alt="">
                            </div></li>`;
    }

    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", () => {
            console.log(e.querySelector(".songinfo").firstElementChild.innerHTML)
            playmusic(e.querySelector(".songinfo").firstElementChild.innerHTML.trim())
        })
    });


}

let playmusic = (track, pause = false) => {
    currentsong.src = `/${currentfolder}/` + track;
    if (!pause) {
        currentsong.play();
        play.src = "pause-circle-stroke-rounded.svg";
    }
    document.querySelector(".songinf").innerHTML = decodeURI(track);
    document.querySelector(".songtime").innerHTML;
}

async function main() {
    await getsongs("Songs/musicfolder2")

    playmusic(songs[0], true)


    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play();
            play.src = "pause-circle-stroke-rounded.svg"
        }
        else {
            currentsong.pause();
            play.src = "play-circle-stroke-rounded.svg"
        }
    });

    currentsong.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentsong.currentTime)}/${secondsToMinutesSeconds(currentsong.duration)}`
        document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration) * 100 + "%"
    })

    document.querySelector(".seekinside").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentsong.currentTime = ((currentsong.duration) * percent) / 100
    })

    document.querySelector(".menu").addEventListener("click", () => {
        document.querySelector(".leftp").style.left = "0";
    })


    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".leftp").style.left = "-100%";
    })

    pervious.addEventListener("click", () => {
        currentsong.pause()
        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
        if ((index - 1) >= 0) {
            playmusic(songs[index - 1])
        }
    })

    nextsong.addEventListener("click", () => {
        currentsong.pause()
        let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
        if ((index + 1) < songs.length) {
            playmusic(songs[index + 1])
        }
    })

    document.getElementsByTagName("input")[0].addEventListener("change", (e) => {
        currentsong.volume = parseInt(e.target.value) / 100
        if (currentsong.volume > 0) {
            document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg", "volume.svg")
        }
    })

    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            songs = await getsongs(`songs/${item.currentTarget.dataset.folder}`)
        })
    });


}

main()