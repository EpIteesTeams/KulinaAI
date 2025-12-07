'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface HoveredState {
    width: number;
    height: number;
    borderRadius: string;
}

const Cursor: React.FC = () => {
    const [hoveredState, setHoveredState] = useState<HoveredState | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const lastHoveredTarget = useRef<Element | null>(null);

    // Use motion values for smooth performance
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    const smoothX = useSpring(cursorX, springConfig);
    const smoothY = useSpring(cursorY, springConfig);

    useEffect(() => {
        // Check if device supports hover (not touch-only)
        const hasHover = window.matchMedia('(hover: hover)').matches;
        if (!hasHover) return;

        setIsVisible(true);

        const moveCursor = (e: MouseEvent) => {
            // Only update position if we are NOT snapped to an element
            if (!lastHoveredTarget.current) {
                cursorX.set(e.clientX);
                cursorY.set(e.clientY);
            }
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = (e.target as Element).closest('[data-cursor="snap"]');

            // If the target is the same as the last one, do nothing to prevent loops
            if (target === lastHoveredTarget.current) return;
            lastHoveredTarget.current = target;

            if (target) {
                const rect = target.getBoundingClientRect();
                setHoveredState({
                    width: rect.width,
                    height: rect.height,
                    borderRadius: getComputedStyle(target).borderRadius || '12px'
                });
                cursorX.set(rect.left + rect.width / 2);
                cursorY.set(rect.top + rect.height / 2);
            } else {
                setHoveredState(null);
            }
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        const handleMouseEnter = () => {
            setIsVisible(true);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
        };
    }, [cursorX, cursorY]);

    if (!isVisible) return null;

    return (
        <motion.div
            style={{
                position: 'fixed',
                left: smoothX,
                top: smoothY,
                translateX: '-50%',
                translateY: '-50%',
                width: hoveredState ? hoveredState.width : 20,
                height: hoveredState ? hoveredState.height : 20,
                backgroundColor: 'rgba(255, 255, 255, 0.3)',
                borderRadius: hoveredState ? hoveredState.borderRadius : '50%',
                pointerEvents: 'none',
                zIndex: 9999,
                backdropFilter: 'blur(2px)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
            animate={{
                width: hoveredState ? hoveredState.width : 20,
                height: hoveredState ? hoveredState.height : 20,
                borderRadius: hoveredState ? hoveredState.borderRadius : '50%',
                backgroundColor: hoveredState ? 'rgba(200, 200, 200, 0.2)' : 'rgba(200, 200, 200, 0.5)',
            }}
            transition={{
                type: 'spring',
                damping: 25,
                stiffness: 300,
                mass: 0.5
            }}
        />
    );
};

export default Cursor;
