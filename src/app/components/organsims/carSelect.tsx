import { Car } from "@/app/page";
import { motion } from "framer-motion";
import { useState } from "react";

const cars: Car[] = [
    { name: "Mercedes AMG", image: "/marcedesCar.png" },
    { name: "Ferrari F1", image: "/ferrariCar.png" },
    { name: "Red Bull RB", image: "/redbullCar.png " },
];

export default function CarSelect({
    title,
    subTitle,
    onSelect,
    isAnimating = false
}: {
    title: string;
    subTitle: string;
    onSelect: (car: Car) => void;
    isAnimating?: boolean;
}) {
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);

    const containerVariants: any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const cardVariants: any = {
        hidden: {
            opacity: 0,
            y: 30,
            scale: 0.9
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    return (
        <div className="p-8">
            <motion.div
                className="py-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl glow-text font-bold mb-2 text-white text-center">{title}</h1>
                <h2 className="text-2xl font-semibold mb-6 text-white text-center">{subTitle}</h2>
            </motion.div>
            <div className="flex items-center justify-center py-8 mt-12">
                <motion.div
                    className="grid grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {cars.map((car) => (
                        <motion.div
                            key={car.name}
                            variants={cardVariants}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.3 }
                            }}
                            whileTap={{ scale: 0.95 }}
                            onHoverStart={() => !isAnimating && setHoveredCard(car.name)}
                            onHoverEnd={() => setHoveredCard(null)}
                        >
                            <div
                                onClick={() => !isAnimating && onSelect(car)}
                                className={`relative cursor-pointer ${isAnimating ? 'pointer-events-none' : ''}`}
                            >
                            
                              

                                <div className="relative h-96 bg-[#00A896] transform skew-x-[-12deg] overflow-hidden rounded-lg shadow-lg">
                                    <div className="h-full flex flex-col items-center justify-center p-6 transform skew-x-[12deg]">

                                        <div className="mb-0">
                                            <img
                                                src={car.image}
                                                alt={car.name}
                                                className="h-36 w-52 mx-auto object-contain"
                                            />
                                        </div>


                                        <h2 className="text-2xl font-bold text-[#C5F6F1] text-center mb-2">
                                            {car.name}
                                        </h2>

                                        <p className="text-gray-100 text-sm mt-0">
                                            Click to select
                                        </p>
                                        <div className="mt-4 w-8 h-1 bg-linear-to-r from-amber-400 to-blue-400 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <motion.p
                className="text-center text-gray-400 mt-12 text-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
            >
                {isAnimating ? "Loading..." : "Select a car to continue"}
            </motion.p>
        </div>
    );
}