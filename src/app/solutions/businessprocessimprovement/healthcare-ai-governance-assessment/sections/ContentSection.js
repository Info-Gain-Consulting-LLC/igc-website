"use client"
import React from 'react';
import { motion } from "framer-motion";
import { CheckCircle, Shield, Users, Target, AlertTriangle, Lightbulb, FileText, Clock, Activity, Heart } from 'lucide-react';
import ResourceDownloadForm from '@/app/components/ResourceDownloadForm';

export default function ContentSection() {
    const whoIsFor = [
        "Hospitals & healthcare facilities",
        "Donor-funded health programs & NGOs",
        "Digital health & telemedicine providers",
        "Research, diagnostics & clinical trial institutions",
        "Health insurers, regulators & oversight bodies"
    ];

    const challengePoints = [
        "Patient data shared via WhatsApp, ChatGPT, and personal devices",
        "AI diagnostics deployed without local validation or bias assessment",
        "Clinical notes and medical images uploaded to external AI tools",
        "Unclear data residency and ownership",
        "Increasing donor, board, and regulator scrutiny"
    ];

    const whyMattersPoints = [
        "AI use becomes fragmented and unsafe",
        "Decisions are made on unverified AI outputs",
        "Patient data leaks into external models",
        "Organizations appear reactive, not intentional"
    ];

    const phase1Activities = [
        "Map all AI and digital health tools (official and shadow use)",
        "Trace patient data flows and data residency",
        "Assess compliance with the Kenya Data Protection Act",
        "Review donor data protection requirements",
        "Survey staff AI and digital health practices"
    ];

    const phase2Activities = [
        "Strategic risks: data sovereignty, donor funding exposure, regulatory penalties",
        "Operational risks: clinical errors, AI bias, infrastructure dependency",
        "Reputational risks: patient trust and community impact",
        "Identify high-value, low-risk AI opportunities",
        "Define where AI use should be restricted"
    ];

    const phase3Deliverables = [
        "AI Governance & Data Protection Policy",
        "AI tool evaluation and approval framework",
        "Kenya Data Protection Act compliance toolkit",
        "Donor and board communication package",
        "Staff training and change management guidance",
        "90-day implementation roadmap"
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
                    <Heart className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">Info Gain Consulting</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Healthcare AI Governance & Data Protection</h3>
            <p className="text-sm text-white/80 mb-4">Assessment Guide & Framework</p>
            <div className="mt-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5" />
                </div>
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <Activity className="h-5 w-5" />
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-xs text-white/70">Includes: 6-Week Programme Overview, Compliance Checklists, Assessment Framework</p>
            </div>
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
                    {/* Who This Is For */}
                    <motion.div
                        className="mb-10 p-6 bg-gray-50 rounded-xl border border-gray-200"
                        variants={sectionVariants}
                    >
                        <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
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
                                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                                    {point}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* The Challenge We See */}
                    <motion.div
                        className="mb-10 p-6 bg-primary/5 rounded-xl border border-primary/20"
                        variants={sectionVariants}
                    >
                        <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <AlertTriangle className="h-4 w-4 text-primary" />
                            </span>
                            The Challenge We See
                        </h2>
                        <p className="text-gray-700 mb-4">
                            Across healthcare organizations, <strong className="text-primary">AI is already in use</strong> — but unmanaged:
                        </p>
                        <ul className="space-y-3">
                            {challengePoints.map((point, index) => (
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
                        <div className="mt-6 p-4 bg-white rounded-lg border-l-4 border-primary">
                            <p className="text-gray-800 italic">
                                <strong>Key Reality:</strong> Most organizations don&apos;t know where the real risk is — until they&apos;re asked.
                            </p>
                        </div>
                    </motion.div>

                    {/* Why This Matters */}
                    <motion.div
                        className="mb-10 p-6 bg-gray-50 rounded-xl border border-gray-200"
                        variants={sectionVariants}
                    >
                        <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <Lightbulb className="h-4 w-4 text-primary" />
                            </span>
                            Why This Matters
                        </h2>
                        <ul className="space-y-3 mb-4">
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
                        <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                            <p className="text-gray-800 italic">
                                <strong>Future audits will ask:</strong> &quot;When did you start governing AI?&quot;
                            </p>
                        </div>
                    </motion.div>

                    {/* Our 6-Week Assessment Programme */}
                    <motion.div
                        className="mb-10"
                        variants={sectionVariants}
                    >
                        <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                            <span className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                <Clock className="h-5 w-5 text-primary" />
                            </span>
                            Our 6-Week Assessment Programme
                        </h2>

                        {/* Phase 1 */}
                        <div className="mb-6 p-6 bg-gray-50 rounded-xl border border-gray-200">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-full">Phase 1</span>
                                <span className="text-gray-500 text-sm">Weeks 1-2</span>
                            </div>
                            <h3 className="text-lg font-bold text-primary mb-2">Digital Health Reality Check</h3>
                            <p className="text-gray-600 mb-4 italic">Goal: Understand what is actually happening today.</p>
                            <ul className="space-y-2">
                                {phase1Activities.map((point, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        className="flex items-start gap-3 text-gray-700 text-sm"
                                    >
                                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                                        {point}
                                    </motion.li>
                                ))}
                            </ul>
                            <div className="mt-4 p-3 bg-white rounded-lg border border-primary/20">
                                <p className="text-sm text-gray-700">
                                    <strong className="text-primary">Output:</strong> Current AI & Digital Health Exposure Report
                                </p>
                            </div>
                        </div>

                        {/* Phase 2 */}
                        <div className="mb-6 p-6 bg-primary/5 rounded-xl border border-primary/20">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-full">Phase 2</span>
                                <span className="text-gray-500 text-sm">Weeks 3-4</span>
                            </div>
                            <h3 className="text-lg font-bold text-primary mb-2">AI Risk & Opportunity Mapping</h3>
                            <p className="text-gray-600 mb-4 italic">Goal: Separate hype from real, defensible value.</p>
                            <ul className="space-y-2">
                                {phase2Activities.map((point, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        className="flex items-start gap-3 text-gray-700 text-sm"
                                    >
                                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                                        {point}
                                    </motion.li>
                                ))}
                            </ul>
                            <div className="mt-4 p-3 bg-white rounded-lg border border-primary/20">
                                <p className="text-sm text-gray-700">
                                    <strong className="text-primary">Output:</strong> AI Risk & Opportunity Matrix
                                </p>
                            </div>
                        </div>

                        {/* Phase 3 */}
                        <div className="mb-6 p-6 bg-gray-50 rounded-xl border border-gray-200">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-full">Phase 3</span>
                                <span className="text-gray-500 text-sm">Weeks 5-6</span>
                            </div>
                            <h3 className="text-lg font-bold text-primary mb-2">Governance & Readiness Framework</h3>
                            <p className="text-gray-600 mb-4 italic">Goal: Give leadership something they can stand behind.</p>
                            <ul className="space-y-2">
                                {phase3Deliverables.map((point, index) => (
                                    <motion.li
                                        key={index}
                                        variants={itemVariants}
                                        className="flex items-start gap-3 text-gray-700 text-sm"
                                    >
                                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                        {point}
                                    </motion.li>
                                ))}
                            </ul>
                            <div className="mt-4 p-3 bg-white rounded-lg border border-primary/20">
                                <p className="text-sm text-gray-700">
                                    <strong className="text-primary">Output:</strong> Healthcare AI Governance Framework
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Why IGC */}
                    <motion.div
                        className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20"
                        variants={sectionVariants}
                    >
                        <h3 className="text-lg font-bold text-primary mb-4">Why Info Gain Consulting?</h3>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-3 text-gray-700">
                                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                <span>Proven experience with healthcare organizations including Kenya Climate Ventures</span>
                            </li>
                            <li className="flex items-start gap-3 text-gray-700">
                                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                <span>Certified AI/ML technical credentials and expertise</span>
                            </li>
                            <li className="flex items-start gap-3 text-gray-700">
                                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                <span>In-house AI/ML products demonstrating practical capabilities</span>
                            </li>
                            <li className="flex items-start gap-3 text-gray-700">
                                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                <span>Strategic partnerships with leading AI vendors</span>
                            </li>
                        </ul>
                    </motion.div>
                </motion.div>

                {/* Right Form Section - Using Reusable Component */}
                <ResourceDownloadForm
                    title="Download the Assessment Guide"
                    resourceName="Healthcare AI Governance & Data Protection Assessment"
                    resourceSubtitle="6-Week Programme Overview"
                    buttonText="DOWNLOAD GUIDE"
                    consultationText="I'm interested in a free 30-min assessment call"
                    showConsultationCheckbox={true}
                    coverContent={<FormCoverContent />}
                    downloadUrl="/whitepapers/Healthcare-AI-Governance-and-Data-Protection-Assessment-Guide.pdf"
                />
            </div>
        </section>
    );
}