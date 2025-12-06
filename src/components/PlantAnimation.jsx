import React, { useEffect, useRef } from 'react';

const PlantAnimation = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Clear previous plants to prevent duplicates on re-render
        container.innerHTML = '';

        const plantCount = window.innerWidth < 768 ? 40 : 100;

        const createPlant = () => {
            const plant = document.createElement('div');
            plant.className = 'plant';

            const leftPos = Math.random() * 100;
            const scale = 0.5 + Math.random() * 0.8;
            const delay = Math.random() * 2;
            const duration = 2 + Math.random() * 3;

            plant.style.left = `${leftPos}%`;
            plant.style.transform = `scale(${scale})`;
            plant.style.zIndex = Math.floor(scale * 10);
            plant.style.animation = `sway ${duration}s ease-in-out infinite alternate`;
            plant.style.animationDelay = `-${delay}s`;

            const stemHeight = 80 + Math.random() * 80;
            const stem = document.createElement('div');
            stem.className = 'stem';
            stem.style.height = `${stemHeight}px`;

            for (let j = 0; j < 3; j++) {
                const leaf = document.createElement('div');
                leaf.className = 'leaf';
                leaf.style.width = '15px';
                leaf.style.height = '15px';
                leaf.style.top = `${stemHeight - (20 + j * 20)}px`;
                if (j % 2 === 0) {
                    leaf.style.left = '2px'; leaf.style.transform = 'rotate(-45deg)';
                } else {
                    leaf.style.left = '-13px'; leaf.style.transform = 'scaleX(-1) rotate(-45deg)';
                }
                plant.appendChild(leaf);
            }

            if (Math.random() > 0.7) {
                const flower = document.createElement('div');
                flower.className = 'flower';
                plant.appendChild(flower);
            }

            plant.appendChild(stem);
            container.appendChild(plant);
        };

        for (let i = 0; i < plantCount; i++) {
            createPlant();
        }
    }, []);

    return <div ref={containerRef} className="alfalfa-container"></div>;
};

export default PlantAnimation;