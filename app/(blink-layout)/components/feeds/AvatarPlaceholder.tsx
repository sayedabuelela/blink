import React from 'react';
import { getInitials } from '@/app/(blink-layout)/utils/helpers';

const AvatarPlaceholder = ({ name, size = 40 }: { name: string, size?: number }) => {
    const initials = getInitials(name);
    return (
        <div
            className="avatar-placeholder"
            style={{
                width: size,
                height: size,
                borderRadius: '50%',
                backgroundColor: '#ccc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: size / 2,
                fontWeight: 'bold',
                textTransform: 'uppercase',
            }}
        >
            {initials}
        </div>
    );
};

export default AvatarPlaceholder;