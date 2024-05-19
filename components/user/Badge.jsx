import { useMemo } from 'react';

const getRandomColorClasses = () => {
    const bgColors = [
        'bg-[#F9F5FF]', 'bg-[#F8F9FC]', 'bg-[#F0F9FF]',
        'bg-[#EEF4FF]', 'bg-[#FFF6ED]', 'bg-[#FDF2FA]',
        'bg-[#ECFDF3]', 'bg-[#FFF1F3]'
    ];
    const textColors = [
        'text-primary', 'text-[#363F72]', 'text-[#026AA2]',
        'text-[#3538CD]', 'text-[#C4320A]', 'text-[#C11574]',
        'text-[#027A48]', 'text-[#C01048]'
    ];
    const randomIndex = Math.floor(Math.random() * bgColors.length);
    return `${bgColors[randomIndex]} ${textColors[randomIndex]}`;
};

const Badge = ({ text }) => {

    const randomColorClasses = useMemo(() => getRandomColorClasses(), []);

    return (
        <span className={`inline-flex items-center font-medium gap-x-1.5 py-1 px-2 rounded-full text-[12px] ${randomColorClasses}`}>
            {text}
        </span>
    );
};

export default Badge;
