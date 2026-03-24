//#region interfaces
interface ICard {
    id: number;
    src: string;
    flip:string;
    clickable:boolean;
    index?:number;
}

interface IPrepare {
    cards: ICard[];
    selectedCard_1: ICard | null;
    selectedCard_2: ICard | null;
    selectedIndex_1: number;
    selectedIndex_2: number;
    progress: number;
    fullTrack: HTMLAudioElement;
    flipAudio: HTMLAudioElement;
    goodAudio: HTMLAudioElement;
    badAudio: HTMLAudioElement;
    gameOverAudio: HTMLAudioElement;
}
//#endregion

//#region variable declaration
const prepare: IPrepare = {
    cards: [],
    progress: 0,
    selectedCard_1: null,
    selectedCard_2: null,
    selectedIndex_1: 0,
    selectedIndex_2: 0,
    fullTrack: new Audio("./assets/audios/gamelevel.wav"),
    flipAudio: new Audio("./assets/audios/flipcard.mp3"),
    goodAudio: new Audio("./assets/audios/Success.mp3"),
    badAudio: new Audio("./assets/audios/Fail.mp3"),
    gameOverAudio: new Audio("./assets/audios/GameOver.mp3")
};

prepare.fullTrack.loop = true;

const numberOfCards = 12;
const TempNumbers: string[] = [];
let cardsHtmlContent: string = "";
const imageFiles = ["c#1.jpg", "c++1.png", "c1.png", "css1.png", "html.png", "js1.jpg"];
//#endregion

//#region functions declaration

const getRandomInt = (min: number, max: number): number => {
    let result: number = 0;
    let exists = true;

    min = Math.ceil(min);
    max = Math.floor(max);

    while (exists) {
        result = Math.floor(Math.random() * (max - min + 1)) + min;

        if (!TempNumbers.find(no => no === result.toString())) {
            exists = false;
            TempNumbers.push(result.toString());
        }
    }

    return result;
};

const toggleFlip = (index: number) => {
    prepare.fullTrack.play();

    const card = prepare.cards[index];

    if (card && !card.flip && card.clickable) {
        flip(card, index);
        selectCard(card, index);
    }
};

const flip = (card: ICard, index: number) => {
    prepare.flipAudio.play();

    card.flip = card.flip === "" ? "flip" : "";

    const el = document.getElementById(`card-flip-${index}`);
    if (el) {
        el.classList.value = card.flip;
    }
};

const stopAudio = (audio: HTMLAudioElement) => {
    if (audio && typeof audio.pause === "function") {
        if (!audio.paused) {
            audio.pause();
            audio.currentTime = 0;
        }
    }
};

const checkFinish = () => {

    if (prepare.cards.filter(c => !c.clickable).length === numberOfCards) {
        if (prepare.fullTrack) stopAudio(prepare.fullTrack);
        if (prepare.goodAudio) stopAudio(prepare.goodAudio);
        if (prepare.badAudio) stopAudio(prepare.badAudio);
        if (prepare.gameOverAudio && typeof prepare.gameOverAudio.play === "function") {
            prepare.gameOverAudio.play();
        }
    }
};

const changeProgress = () => {

    const progress =
        prepare.cards.filter(c => !c.clickable).length / numberOfCards * 100;

    const progressElement = document.getElementById("progress");

    if (progressElement) {
        progressElement.style.width = `${progress}%`;
        progressElement.innerText = `${progress}%`;
    }
};

const selectCard = (card: ICard, index: number) => {

    if (!prepare.selectedCard_1) {
        prepare.selectedCard_1 = card;
        prepare.selectedIndex_1 = index;
    }
    else if (!prepare.selectedCard_2) {
        prepare.selectedCard_2 = card;
        prepare.selectedIndex_2 = index;
    }

    if (prepare.selectedCard_1 && prepare.selectedCard_2) {

        if (prepare.selectedCard_1.src === prepare.selectedCard_2.src) {

            prepare.selectedCard_1.clickable = false;
            prepare.selectedCard_2.clickable = false;

            if (prepare.badAudio) stopAudio(prepare.badAudio);
            if (prepare.goodAudio) stopAudio(prepare.goodAudio);
            if (prepare.goodAudio && typeof prepare.goodAudio.play === "function") {
                prepare.goodAudio.play();
            }

            changeProgress();
            checkFinish();
            
            prepare.selectedCard_1 = null;
            prepare.selectedCard_2 = null;
        }
        else {
            setTimeout(() => {

                if (prepare.badAudio) stopAudio(prepare.badAudio);
                if (prepare.goodAudio) stopAudio(prepare.goodAudio);
                if (prepare.badAudio && typeof prepare.badAudio.play === "function") {
                    prepare.badAudio.play();
                }

                if (prepare.selectedCard_1 !== null && prepare.selectedCard_2 !== null) {
                    flip(prepare.selectedCard_1, prepare.selectedIndex_1);
                    flip(prepare.selectedCard_2, prepare.selectedIndex_2);
                }

                prepare.selectedCard_1 = null;
                prepare.selectedCard_2 = null;

            }, 1000);
        }
    }
};

//#endregion

//#region game logic
for(let index=0;index<numberOfCards/2;index++) {
    const imageName = imageFiles[index];
    prepare.cards.push({
        id: getRandomInt(0,numberOfCards),
        src: imageName, 
        flip: "",
        clickable: true,
        index
    });
       prepare.cards.push({
        id: getRandomInt(0,numberOfCards),
        src: imageName,
        flip: "",
        clickable: true,
        index
    });
}
prepare.cards.sort((a,b)=>a.id>b.id?1:-1);
prepare.cards.forEach((item,index) => {
    cardsHtmlContent += `
    <span class="col-sm-3 col-lg-2">
    <!--card flip-->
    <div onclick="toggleFlip(${index})" class="card-flip" >
    <div id="card-flip-${index}" >
    <div class="front">
    <!-- card front-->
    <div class="card">
    <img class="card-image" src="./assets/images/back.png" alt="Loading...">
    <span class="card-content">${index+1}</span>
    </div>
    </div>
    <div class="back">
    <!-- card back-->
    <div class="card">
    <img src="./assets/images/${item.src}" alt="Image [100%x180]" 
    data-holder-rendered="true" style="height: 120px; width: 100%; display: block;">
    </div>
    </div>
    </div>
    </div>
    </span>`
    ;

}
);
const cardsContainer = document.getElementById("cards");
if (cardsContainer) {
    cardsContainer.innerHTML = cardsHtmlContent;
}

//#endregion

// Make toggleFlip available globally
(window as any).toggleFlip = toggleFlip;

