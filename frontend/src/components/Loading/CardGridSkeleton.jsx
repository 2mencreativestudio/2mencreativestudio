import React from 'react';

const CardGridSkeleton = ({ count = 6 }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(count).fill(0).map((_, index) => (
                <div key={index} className="bg-dark-secondary rounded-xl p-6 border border-border/30 h-full">
                    {/* Image/Icon Skeleton */}
                    <div className="w-full h-48 bg-dark-tertiary rounded-lg mb-4 animate-pulse"></div>

                    {/* Title Skeleton */}
                    <div className="h-6 w-3/4 bg-dark-tertiary rounded mb-3 animate-pulse"></div>

                    {/* Text Skeleton */}
                    <div className="space-y-2 mb-4">
                        <div className="h-4 w-full bg-dark-tertiary rounded animate-pulse"></div>
                        <div className="h-4 w-5/6 bg-dark-tertiary rounded animate-pulse"></div>
                    </div>

                    {/* Tags/Footer Skeleton */}
                    <div className="flex gap-2 mt-auto">
                        <div className="h-6 w-16 bg-dark-tertiary rounded-full animate-pulse"></div>
                        <div className="h-6 w-16 bg-dark-tertiary rounded-full animate-pulse"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default CardGridSkeleton;
