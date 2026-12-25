import { ReactNode } from "react";
import "./style.css"

type buttonProps = {
    label?: string;
    children?:ReactNode;
    onClick: () => void;
    variant: "light" | "dark";
    title?: string;
    className?: string;
};

export function ActionButton({label, children, onClick, variant = "light", title, className}: buttonProps) {
    return (
        <button type="button" onClick={onClick} className={`btn btn-${variant} ${className}`} title={title}>
            {children} {label}
        </button>
    )
}