"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, Heart, Angry } from "lucide-react";

const reactions = [
    { type: "love", icon: <Heart size={18} className="text-red-500" />, label: "Love" },
    { type: "like", icon: <ThumbsUp size={18} className="text-blue-500" />, label: "Like" },
    { type: "angry", icon: <Angry size={18} className="text-orange-500" />, label: "Angry" },
];

const ReactionsMenu = ({ onSelect }: { onSelect: (reaction: string) => void }) => {
    return (
        <motion.div
            className="absolute bottom-full mb-2 flex space-x-2 bg-gray-800 p-2 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
        >
            {reactions.map(({ type, icon, label }) => (
                <button
                    key={type}
                    className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition"
                    onClick={() => onSelect(type)}
                    aria-label={label}
                >
                    {icon}
                </button>
            ))}
        </motion.div>
    );
};

export default ReactionsMenu;
