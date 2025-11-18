export type Game = {
    id: number,
    title: string,
    img: string,
    tags: string[],
    price: number,
    reducedPrice?: number,
    owned: boolean,
}