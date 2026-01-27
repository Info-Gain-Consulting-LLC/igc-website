"use client"
import React, { useRef, useState } from 'react';
import { motion } from "framer-motion";
import emailjs from '@emailjs/browser';
import MessageNotification from './MessageNotification';
import { Download } from 'lucide-react';

export default function ResourceDownloadForm({
    title = "Download this free guide now!",
    resourceName = "Resource Guide",
    resourceSubtitle = "",
    buttonText = "GET GUIDE",
    consultationText = "Are you interested in a consultation?",
    showConsultationCheckbox = true,
    coverContent = null,
    onSuccess = null,
    downloadUrl = null
}) {
    const form = useRef();
    const [showNotification, setShowNotification] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [consultationInterest, setConsultationInterest] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        emailjs.sendForm('service_qfsc7ak', 'template_yg3o6gc', form.current, 'iQOn9Wowuko5GvTQB')
            .then((result) => {
                console.log(result.text);
                setShowNotification(true);

                // Trigger file download if downloadUrl is provided
                if (downloadUrl) {
                    const link = document.createElement('a');
                    link.href = downloadUrl;
                    link.download = downloadUrl.split('/').pop() || 'download';
                    link.target = '_blank';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                }

                e.target.reset();
                setConsultationInterest(false);
                if (onSuccess) onSuccess();
            }, (error) => {
                console.log(error.text);
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    const handleCloseClick = () => {
        setShowNotification(false);
    };

    return (
        <motion.div
            className="lg:w-2/5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
        >
            <div className="bg-gray-100 rounded-xl p-6 sticky top-24">
                {/* Guide Cover Image/Content */}
                {coverContent ? (
                    coverContent
                ) : (
                    <div className="bg-gradient-to-br from-primary to-primary/80 rounded-lg p-6 mb-6 text-white">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <span className="text-sm font-medium">Info Gain Consulting</span>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{resourceName}</h3>
                        {resourceSubtitle && <p className="text-sm text-white/80">{resourceSubtitle}</p>}
                    </div>
                )}

                {/* Download Form */}
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                    {title}
                </h4>

                <form ref={form} onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                name="firstname"
                                placeholder="First Name *"
                                required
                                className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                            />
                        </div>
                        <div className="relative">
                            <input
                                type="text"
                                name="lastname"
                                placeholder="Last Name *"
                                required
                                className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                            />
                        </div>
                    </div>

                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            placeholder="Company Email *"
                            required
                            className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                        />
                    </div>

                    <div className="relative">
                        <input
                            type="text"
                            name="organization"
                            placeholder="Company / Organization *"
                            required
                            className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                        />
                    </div>

                    <div className="relative">
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                        />
                    </div>

                    {showConsultationCheckbox && (
                        <div className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                id="consultationInterest"
                                name="consultationInterest"
                                checked={consultationInterest}
                                onChange={(e) => setConsultationInterest(e.target.checked)}
                                className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary cursor-pointer"
                            />
                            <label htmlFor="consultationInterest" className="text-gray-600 text-sm cursor-pointer">
                                {consultationText}
                            </label>
                        </div>
                    )}

                    {/* Hidden field to indicate the resource */}
                    <input type="hidden" name="message" value={`Request for ${resourceName} - Consultation Interest: ${consultationInterest ? 'Yes' : 'No'}`} />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            'PROCESSING...'
                        ) : (
                            <>
                                {downloadUrl && <Download className="h-5 w-5" />}
                                {buttonText}
                            </>
                        )}
                    </button>

                    <p className="text-xs text-gray-500 text-center">
                        By submitting this form, you agree to our{' '}
                        <a href="/privacypolicy" className="text-primary hover:underline">Privacy Policy</a>
                        {' '}and{' '}
                        <a href="/terms-and-conditions" className="text-primary hover:underline">Terms of Service</a>.
                    </p>
                </form>
            </div>

            {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
        </motion.div>
    );
}