export default function formatPrice(price: number) {
    return price % 1 === 0 ? `${price}.-` : price.toFixed(2);
}