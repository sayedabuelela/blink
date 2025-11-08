"use client";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MessageCircle, BookmarkIcon } from 'lucide-react';
import { formatDate } from "@/app/utilities/helpers";
import Blink, { BlinkImage } from "@/app/(blink-layout)/entities/Blink";
import React from "react";
import BlinkStats from "@/app/(blink-layout)/components/feeds/BlinkStats";
import Image from "next/image";

const ImageGrid = ({ images }: { images: BlinkImage[] | undefined }) => {
    if (!images || images.length === 0) return null;

    const getGridClass = (count: number) => {
        switch (count) {
            case 1:
                return "grid-cols-1";
            case 2:
                return "grid-cols-2";
            case 3:
                return "grid-cols-2";
            case 4:
                return "grid-cols-2";
            default:
                return "grid-cols-2";
        }
    };

    const getImageClass = (index: number, total: number) => {
        if (total === 1) return "aspect-video";
        if (total === 2) return "aspect-video";
        if (total === 3) {
            if (index === 0) return "row-span-2 aspect-square";
            return "aspect-video";
        }
        if (total === 4) return "aspect-square";
        return "aspect-video";
    };

    return (
        <div className={`grid ${getGridClass(images.length)} gap-2 mt-3 rounded-xl overflow-hidden`}>
            {images.map((image, index) => (
                console.log(`http://localhost:3000/images/600x600/${image}`),
                <div
                    key={index}
                    className={`relative ${getImageClass(index, images.length)}`}
                >
                    
                    <Image
                        src={`http://localhost:3000/images/600x600/${image}`}
                        alt={`Blink image ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
            ))}
        </div>
    );
};

const BlinkCard = ({ blink }: { blink: Blink }) => {
    const router = useRouter();

    const handleCardClick = () => {
        router.push(`${blink.user.id}/blinks/${blink.id}`);
    };

    const stopPropagation = (e: React.MouseEvent) => {
        e.stopPropagation();
    };
    
    return (
        <div
            key={blink.id}
            onClick={handleCardClick}
            className="cursor-pointer bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-800 rounded-xl p-4"
        >
            <div className="flex space-x-3">
                <Link
                    href={`/${blink.user.id}`}
                    onClick={stopPropagation}
                    className="shrink-0"
                >
                    <img
                        src={blink.user.avatar}
                        alt={blink.user.full_name}
                        className="w-10 h-10 rounded-full hover:opacity-80"
                    />
                </Link>

                <div className="flex-1">
                    <div className="flex items-center space-x-1">
                        <Link
                            href={`/${blink.user.id}`}
                            onClick={stopPropagation}
                            className="font-medium text-gray-100 dark:text-gray-200 hover:underline"
                        >
                            {blink.user.full_name}
                        </Link>

                        <Link
                            href={`/${blink.user.id}`}
                            onClick={stopPropagation}
                            className="text-gray-400 text-sm hover:underline"
                        >
                            @{blink.user.username}
                        </Link>

                        <span className="text-gray-400 text-sm">
                            • {formatDate(blink.created_at)}
                        </span>
                    </div>

                    <p className="mt-2 text-gray-100 dark:text-gray-200">
                        {blink.content}
                    </p>
                    <ImageGrid images={blink.images} />
                    <BlinkStats
                        userId={blink.user.id}
                        blinkId={blink.id}
                        initialComments={blink.comments}
                        initialLikes={blink.likes}
                        user_reaction={blink.user_reaction}
                    />
                </div>
            </div>
        </div>
    );
}

export default BlinkCard;
