interface CartItemProps {
    subtotal: number
}

export function CartSummary({ subtotal }: CartItemProps) {
    return (
        <div className="flex flex-col gap-1 text-sm">
            <div className="flex justify-between border-b border-gray-300 pb-1">
                <span>Subtotal</span>
                <span>€ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold border-b border-gray-300 pb-1 pt-1">
                <span>Total</span>
                <span className="text-green-600">€ {subtotal.toFixed(2)}</span>
            </div>
        </div>
    );
}