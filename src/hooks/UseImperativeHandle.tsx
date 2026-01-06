import {
    forwardRef,
    useImperativeHandle,
    useState,
} from "react";

// Purpose: Customize instance value exposed by a ref in a parent component.
// When to use:
// -When building reusable components and exposing specific methods to the parent.
// -Example: controlling a child modal component’s open()/close() methods.

export type ModalHandle = {
    open: () => void;
    close: () => void;
};

const UseImperativeHadle = forwardRef<ModalHandle>((_, ref) => {
    const [isOpen, setIsOpen] = useState(true);

    useImperativeHandle(ref, () => ({
        open() {
            setIsOpen(true);
        },
        close() {
            setIsOpen(false);
        },
    }));

    if (!isOpen) return null;

    return (
        <div className="container min-h-screen min-w-screen flex items-center justify-center bg-amber-50">
            <div className="flex flex-col gap-3">
                <p className="text-black font-bold">Modal abierto</p>

                <button onClick={() => setIsOpen(false)}>Cerrar</button>
            </div>
        </div>
    );
});

export default UseImperativeHadle;