"use client"
import React from 'react';
import { motion } from "framer-motion";
import { CheckCircle, Shield, Users, Target, AlertTriangle, Lightbulb } from 'lucide-react';
import ResourceDownloadForm from '@/app/components/ResourceDownloadForm';

export default function ContentSection() {
    const whyMattersPoints = [
        "Data protection and privacy exposure",
        "Regulatory and compliance risks",
        "IP leakage and confidential data misuse",
        "Reputational and ethical concerns",
        "Missed opportunities for strategic AI value"
    ];

    const assessmentHelps = [
        "Understand where and how AI is being used today",
        "Identify governance, policy, and control gaps",
        "Assess data protection and compliance exposure",
        "Clarify roles, accountability, and decision rights",
        "Separate real AI opportunities from unmanaged risk"
    ];

    const whoIsFor = [
        "Boards & Executive Leadership",
        "CEOs, COOs, CIOs, CDOs",
        "Risk, Compliance & Legal Leaders",
        "Organizations adopting AI at pace"
    ];

    const whatYouGet = [
        "Current AI risk posture",
        "Readiness for responsible AI adoption",
        "Priority actions to reduce exposure",
        "Practical recommendations aligned to your strategy"
    ];

    const sectionVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                when: 'beforeChildren',
                staggerChildren: 0.1,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
    };

    // Custom cover content for the form
    const FormCoverContent = () => (
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-lg p-6 mb-6 text-white">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Shield className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">Info Gain Consulting</span>
            </div>
            <h3 className="text-xl font-bold mb-2">AI Risk & Readiness Assessment</h3>
            <p className="text-sm text-white/80 mb-4">For Leadership & Executive Teams</p>
            <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <Target className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5" />
                </div>
            </div>
            <p className="text-xs text-white/70 mt-4">Consulting Service</p>
        </div>
    );

    return (
        <section className="py-10 px-6 md:px-10 lg:px-20">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
                {/* Left Content Section */}
                <motion.div
                    className="lg:w-3/5"
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* Introduction - Title removed since it's now in the header */}
                    <div className="mb-10">
                        <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                                <div>
                                    <p className="font-bold text-gray-900 mb-2">Ungoverned AI use is becoming a silent risk.</p>
                                    <p className="text-gray-700">
                                        Across many organizations, AI tools are already in use—often without formal approval, oversight, or clear accountability. By the time it surfaces, it&apos;s no longer a technology issue. It&apos;s a <strong>board, audit, or regulatory</strong> issue.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Why This Matters Now */}
                    <motion.div
                        className="mb-10 p-6 bg-gray-50 rounded-xl border border-gray-200"
                        variants={sectionVariants}
                    >
                        <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <AlertTriangle className="h-4 w-4 text-primary" />
                            </span>
                            Why This Matters Now
                        </h2>
                        <p className="text-gray-700 mb-4">
                            AI adoption is outpacing governance. Without leadership visibility, organizations face:
                        </p>
                        <ul className="space-y-3">
                            {whyMattersPoints.map((point, index) => (
                                <motion.li
                                    key={index}
                                    variants={itemVariants}
                                    className="flex items-start gap-3 text-gray-700"
                                >
                                    <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                                    {point}
                                </motion.li>
                            ))}
                        </ul>
                        <div className="mt-6 p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                            <p className="text-gray-800 italic">
                                <strong>Key Reality:</strong> Most organizations don&apos;t know where the real risk is — until they&apos;re asked.
                            </p>
                        </div>
                    </motion.div>

                    {/* Our Assessment Helps Leaders */}
                    <motion.div
                        className="mb-10 p-6 bg-primary/5 rounded-xl border border-primary/20"
                        variants={sectionVariants}
                    >
                        <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <Lightbulb className="h-4 w-4 text-primary" />
                            </span>
                            Our AI Risk & Readiness Assessment Helps Leaders:
                        </h2>
                        <ul className="space-y-3">
                            {assessmentHelps.map((point, index) => (
                                <motion.li
                                    key={index}
                                    variants={itemVariants}
                                    className="flex items-start gap-3 text-gray-700"
                                >
                                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                    {point}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Two Column Section: Who This Is For & What You Get */}
                    <div className="grid md:grid-cols-2 gap-6 mb-10">
                        {/* Who This Is For */}
                        <motion.div
                            className="p-6 bg-gray-50 rounded-xl border border-gray-200"
                            variants={sectionVariants}
                        >
                            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                                <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                    <Users className="h-4 w-4 text-primary" />
                                </span>
                                Who This Is For
                            </h2>
                            <ul className="space-y-3">
                                {whoIsFor.map((point, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        className="flex items-center gap-3 text-gray-700"
                                    >
                                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                                        {point}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* What You Get */}
                        <motion.div
                            className="p-6 bg-gray-50 rounded-xl border border-gray-200"
                            variants={sectionVariants}
                        >
                            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                                <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                    <Target className="h-4 w-4 text-primary" />
                                </span>
                                What You Get
                            </h2>
                            <p className="text-gray-700 mb-3 text-sm">A clear, executive-level view of:</p>
                            <ul className="space-y-3">
                                {whatYouGet.map((point, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        className="flex items-start gap-3 text-gray-700"
                                    >
                                        <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                                        {point}
                                    </motion.li>
                                ))}
                            </ul>
                            <p className="mt-4 text-sm text-gray-600 italic">
                                Delivered in plain business language, not technical jargon.
                            </p>
                        </motion.div>
                    </div>

                    {/* Get Ahead of the Risk */}
                    <motion.div
                        className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20"
                        variants={sectionVariants}
                    >
                        <h3 className="text-lg font-bold text-primary mb-2">Get Ahead of the Risk</h3>
                        <p className="text-gray-700">
                            Assess your AI position before it becomes a board or audit finding. Our consulting team works directly with leadership to provide actionable insights and strategic recommendations.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Right Form Section - Using Reusable Component */}
                <ResourceDownloadForm
                    title="Request your free assessment consultation!"
                    resourceName="AI Risk & Readiness Assessment"
                    resourceSubtitle="For Leadership & Executive Teams"
                    buttonText="REQUEST CONSULTATION"
                    consultationText="I'm interested in a free 30-min assessment call"
                    showConsultationCheckbox={true}
                    coverContent={<FormCoverContent />}
                />
            </div>
        </section>
    );
}