"use client"
import React, { useState } from 'react';
import { motion } from "framer-motion";
import {
    BarChart3,
    Database,
    Users,
    Activity,
    TrendingUp,
    PieChart,
    Monitor,
    MapPin,
    Calendar,
    Filter,
    Eye,
    Settings,
    ArrowRight,
    CheckCircle,
    MessageSquare,
    Clock,
    Target
} from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';
import CallToAction from '@/app/components/CallToAction';
import HeaderSection from './HeaderSection';

// Dashboard Card Component
const DashboardCard = ({ title, description, features, icon: Icon, image, delay = 0, openModal }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay }}
        className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
        <div className="relative h-64 bg-gradient-to-br from-primary/10 to-primary/5 p-3">
            <div className="absolute top-4 right-4 p-3 bg-primary/10 rounded-lg z-10">
                <Icon className="w-8 h-8 text-primary" />
            </div>
            <div className="h-full flex items-center justify-center">
                {image ? (
                    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg cursor-pointer">
                        <img
                            src={image}
                            alt={`${title} Preview`}
                            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                            onClick={() => openModal(image, `${title} Dashboard`)}
                        />
                    </div>
                ) : (
                    <div className="w-full h-40 bg-white/50 rounded-lg shadow-inner flex items-center justify-center">
                        <div className="text-primary/30 text-sm font-medium">Dashboard Preview</div>
                    </div>
                )}
            </div>
        </div>

        <div className="p-6">
            <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>

            <div className="space-y-2">
                {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                ))}
            </div>
        </div>
    </motion.div>
);

// Feature Item Component
const FeatureItem = ({ icon: Icon, title, description, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
    >
        <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
            <Icon className="w-6 h-6 text-primary" />
        </div>
        <div>
            <h4 className="font-bold text-gray-800 mb-2">{title}</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
    </motion.div>
);

// Benefits Component
const BenefitCard = ({ icon: Icon, title, description, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay }}
        className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
    >
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <h4 className="font-bold text-gray-800 mb-2">{title}</h4>
        <p className="text-gray-600 text-sm">{description}</p>
    </motion.div>
);

export default function DataAnalyticsVisualizationPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalImageSrc, setModalImageSrc] = useState('');
    const [modalImageAlt, setModalImageAlt] = useState('');

    const openModal = (src, alt) => {
        setModalImageSrc(src);
        setModalImageAlt(alt);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setModalImageSrc('');
        setModalImageAlt('');
    };

    const dashboards = [
        {
            title: "Help Desk Dashboard",
            description: "Real-time monitoring of support operations with comprehensive ticket tracking, team performance analytics, and resource optimization insights.",
            features: [
                "Real-time ticket status monitoring",
                "Team assignment tracking",
                "Issue categorization analysis",
                "Performance optimization insights"
            ],
            icon: MessageSquare,
            image: "/Images/dashboards/helpdesk-dashboard.png",
            delay: 0
        },
        {
            title: "Healthcare Facility Distribution Dashboard",
            description: "Interactive mapping and monitoring of healthcare facilities across regions with detailed accuracy metrics and distribution analytics.",
            features: [
                "Geographic facility mapping",
                "Data accuracy tracking by location",
                "State-wise distribution insights",
                "Quality improvement identification"
            ],
            icon: MapPin,
            image: "/Images/dashboards/healthcare-dashboard.png",
            delay: 0.2
        },
        {
            title: "People Analytics Dashboard",
            description: "Comprehensive workforce insights displaying employee distribution, tenure analysis, and organizational composition metrics.",
            features: [
                "Employee grade distribution",
                "Employment status tracking",
                "Joining pattern analysis",
                "Workforce composition monitoring"
            ],
            icon: Users,
            image: "/Images/dashboards/people-analytics-dashboard.png",
            delay: 0.4
        },
        {
            title: "Employment Analytics Dashboard",
            description: "Advanced employment data analysis with demographic breakdowns, educational insights, and comprehensive workforce statistics across multiple dimensions.",
            features: [
                "Multi-dimensional filtering by education, age, and gender",
                "Interactive demographic visualizations",
                "Employment trend analysis by age groups",
                "Educational attainment impact assessment",
                "Gender-based employment distribution",
                "Comprehensive statistical reporting"
            ],
            icon: BarChart3,
            image: "/Images/dashboards/employment-analytics-dashboard.jpg",
            delay: 0.6
        }
    ];

    const capabilities = [
        {
            icon: BarChart3,
            title: "Interactive Data Visualization",
            description: "Create compelling charts, graphs, and visual representations that make complex data easy to understand and actionable."
        },
        {
            icon: Database,
            title: "Real-time Data Processing",
            description: "Process and analyze large datasets in real-time to provide up-to-the-minute insights for critical decision making."
        },
        {
            icon: Filter,
            title: "Advanced Filtering & Drill-down",
            description: "Interactive filtering capabilities and drill-down functionality to explore data at granular levels."
        },
        {
            icon: TrendingUp,
            title: "Predictive Analytics",
            description: "Leverage machine learning and statistical models to forecast trends and predict future outcomes."
        },
        {
            icon: Monitor,
            title: "Custom Dashboard Creation",
            description: "Build tailored dashboards that align with your specific business requirements and KPIs."
        },
        {
            icon: Eye,
            title: "Multi-source Data Integration",
            description: "Seamlessly integrate data from multiple sources and systems for comprehensive analytical insights."
        }
    ];

    const benefits = [
        {
            icon: Target,
            title: "Data-Driven Decision Making",
            description: "Make informed decisions based on accurate, real-time data insights rather than assumptions."
        },
        {
            icon: TrendingUp,
            title: "Improved Performance",
            description: "Identify bottlenecks, optimize processes, and enhance operational efficiency across your organization."
        },
        {
            icon: Clock,
            title: "Time Savings",
            description: "Automate reporting processes and reduce manual data analysis time significantly."
        },
        {
            icon: Activity,
            title: "Enhanced Visibility",
            description: "Gain complete visibility into your operations with comprehensive monitoring and tracking."
        }
    ];

    return (
        <main className="flex flex-col min-h-screen bg-gray-50">
            {/* Hero Section */}
            <HeaderSection />

            {/* Main Content */}
            <div className="relative pb-10">

                {/* Introduction Section */}
                <section className="pt-16 relative z-10">
                    <SectionHeader text="Powerful Analytics Solutions" />
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mx-auto text-center px-6 md:px-10 lg:px-20"
                    >
                        <p className="leading-relaxed mb-8">
                            Our data analytics and visualization capabilities help organizations unlock the power of their data.
                            We create intuitive dashboards and analytics solutions that provide real-time insights, enable data-driven
                            decision making, and drive operational excellence.
                        </p>
                    </motion.div>
                </section>

                {/* Dashboard Showcase */}
                <section className="pt-5 pb-16 px-6 md:px-10 lg:px-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {dashboards.map((dashboard, index) => (
                            <DashboardCard
                                key={index}
                                title={dashboard.title}
                                description={dashboard.description}
                                features={dashboard.features}
                                icon={dashboard.icon}
                                image={dashboard.image}
                                delay={dashboard.delay}
                                openModal={openModal}
                            />
                        ))}
                    </div>
                </section>

                {/* Capabilities Section */}
                <section className="py-16 bg-white">
                    <SectionHeader text="Our Analytics Capabilities" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-6 md:px-10 lg:px-20">
                        {capabilities.map((capability, index) => (
                            <FeatureItem
                                key={index}
                                icon={capability.icon}
                                title={capability.title}
                                description={capability.description}
                                delay={index * 0.1}
                            />
                        ))}
                    </div>
                </section>

                {/* Benefits Section */}
                <section className="py-16 px-6 md:px-10 lg:px-20">
                    <SectionHeader text="Why Choose Our Analytics Solutions?" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {benefits.map((benefit, index) => (
                            <BenefitCard
                                key={index}
                                icon={benefit.icon}
                                title={benefit.title}
                                description={benefit.description}
                                delay={index * 0.1}
                            />
                        ))}
                    </div>
                </section>

                {/* Process Section */}
                <section className="py-16 bg-white">
                    <SectionHeader text="Our Analytics Implementation Process" />
                    <div className="max-w-4xl mx-auto px-6 md:px-10 lg:px-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { step: "1", title: "Data Assessment", desc: "Analyze your current data sources and requirements" },
                                { step: "2", title: "Solution Design", desc: "Create custom dashboard and analytics architecture" },
                                { step: "3", title: "Development", desc: "Build and configure your analytics solutions" },
                                { step: "4", title: "Deployment", desc: "Implement and train your team on the new systems" }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                                        {item.step}
                                    </div>
                                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <CallToAction
                    className={'bg-black py-16 px-10 lg:px-20 mx-10 lg:mx-20'}
                    isLink={false}
                    text={"Ready to Transform Your Data into Insights? Let our experts help you implement powerful analytics and visualization solutions tailored to your organization's needs."}
                    button={'Schedule a Consultation'}
                />
            </div>

            {/* Modal for full-screen image */}
            {isModalOpen && (
                <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50'>
                    <div className='relative max-w-[95vw] max-h-[95vh]'>
                        <button
                            className='absolute -top-10 right-0 text-white text-4xl font-bold hover:text-gray-300 transition-colors'
                            onClick={closeModal}
                        >
                            &times;
                        </button>
                        <img
                            src={modalImageSrc}
                            alt={modalImageAlt}
                            className='max-w-full max-h-full object-contain rounded-lg'
                        />
                    </div>
                </div>
            )}
        </main>
    );
}