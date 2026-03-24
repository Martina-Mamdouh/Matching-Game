import { ICard } from "./card.model";
export interface IPrepare {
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