import React from "react";
import Popup from "reactjs-popup";
import { PlusIcon } from "@phosphor-icons/react";   
import { FormPost } from "../formpost/FormPost";
import 'reactjs-popup/dist/index.css';

export const ModalPost: React.FC = () => {
    return (
        <Popup
            trigger={
                <button
                    type="button"
                    className="bg-zinc-950 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-800 transition duration-300 shadow-log inline-flex items-center gap-2 cursor-pointer"
                >
                    <PlusIcon size={20} weight="bold" />
                    <span>New Post</span>
                </button> 
            }   
            modal
            contentStyle={{
                borderRadius: '1.5rem',
                padding: 0,
                border: 'none',
                background: 'transparent',
                maxWidth: '42rem',
                width: '92%',
            }}
        > 
            <FormPost />
        </Popup>
    );
};