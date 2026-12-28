import { toast, type ToastOptions } from "react-toastify";

export type ToastType = 'success' | 'error' | 'info';

const baseOptions: ToastOptions = {
    position: 'top-right',
    autoClose: 2500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    theme: 'colored',
};

export function ToastAlert(message: string, type: ToastType = 'info') {
    switch (type) {
        case 'success':
            toast.success(message, baseOptions);
            break;
        case 'error':
            toast.error(message, baseOptions);
            break;
        case 'info':
        default:
            toast.info(message, baseOptions);
            break;
    }
}