import React from 'react';

const HeroSkeleton = () => {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark">
            <div className="container mx-auto px-4 text-center z-10">
                {/* Logo Skeleton */}
                <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-dark-secondary animate-pulse border border-border/30"></div>

                {/* Headline Skeleton */}
                <div className="h-16 w-3/4 md:w-1/2 mx-auto mb-6 bg-dark-secondary rounded-lg animate-pulse"></div>

                {/* Subheadline Skeleton */}
                <div className="h-8 w-2/3 md:w-1/3 mx-auto mb-8 bg-dark-secondary rounded-lg animate-pulse"></div>

                {/* Tagline Skeleton */}
                <div className="h-4 w-1/2 mx-auto mb-12 bg-dark-secondary rounded animate-pulse"></div>

                {/* Buttons Skeleton */}
                <div className="flex justify-center gap-4">
                    <div className="h-12 w-40 bg-dark-secondary rounded-lg animate-pulse"></div>
                    <div className="h-12 w-40 bg-dark-secondary rounded-lg animate-pulse"></div>
                </div>
            </div>
        </div>
    );
};

export default HeroSkeleton;
