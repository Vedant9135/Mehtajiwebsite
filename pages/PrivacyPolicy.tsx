import React from 'react';

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-screen">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Privacy Policy</h1>

            <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-slate-400 mb-6">Last updated: November 29, 2025</p>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
                    <p className="text-slate-400">
                        Welcome to Mahetaji ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your financial data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our desktop accounting software (the "Software").
                    </p>
                    <p className="text-slate-400 mt-4">
                        By using the Software, you consent to the data practices described in this policy. If you do not agree with the terms of this Privacy Policy, please do not access the application.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">2. Data Collection & Storage</h2>
                    <h3 className="text-xl font-semibold text-white mb-2">Local-First Architecture</h3>
                    <p className="text-slate-400">
                        Mahetaji is designed as an offline-first application. This means:
                    </p>
                    <ul className="list-disc pl-6 text-slate-400 mt-2 space-y-2">
                        <li><strong>Financial Data:</strong> All your accounting entries, invoices, customer details, and inventory records are stored locally on your device's hard drive. We do not upload this data to our servers.</li>
                        <li><strong>AI Processing:</strong> Our AI features (such as natural language queries and insights) run locally on your machine. Your financial queries are not sent to the cloud for processing.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">3. Information We Collect</h2>
                    <p className="text-slate-400">
                        Since the Software operates locally, our collection of personal data is minimal and strictly limited to:
                    </p>
                    <ul className="list-disc pl-6 text-slate-400 mt-2 space-y-2">
                        <li><strong>License Information:</strong> When you purchase a license, we collect your name, email address, and payment confirmation details to validate your license key.</li>
                        <li><strong>Device ID:</strong> We may collect a unique device identifier to enforce license limits (e.g., 1-device or 3-device plans).</li>
                        <li><strong>Crash Reports:</strong> With your explicit permission, the Software may send anonymous crash reports to help us fix bugs. This data does not contain your financial records.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">4. How We Use Your Information</h2>
                    <p className="text-slate-400">
                        We use the limited information we collect for the following purposes:
                    </p>
                    <ul className="list-disc pl-6 text-slate-400 mt-2 space-y-2">
                        <li>To activate and manage your software license.</li>
                        <li>To provide customer support when you contact us.</li>
                        <li>To notify you about software updates and new features.</li>
                        <li>To prevent fraud and ensure compliance with our Terms of Service.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
                    <p className="text-slate-400">
                        We implement industry-standard security measures to protect the license information we hold. However, since your financial data is stored on your own device, its security also depends on you. We recommend:
                    </p>
                    <ul className="list-disc pl-6 text-slate-400 mt-2 space-y-2">
                        <li>Keeping your operating system updated.</li>
                        <li>Using strong passwords for your computer.</li>
                        <li>Regularly backing up your data using the Software's backup feature.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">6. Third-Party Services</h2>
                    <p className="text-slate-400">
                        We may use third-party payment processors (such as Razorpay or Stripe) to handle transaction data. We do not store your credit card details. These processors adhere to PCI-DSS standards.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">7. Changes to This Policy</h2>
                    <p className="text-slate-400">
                        We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">8. Contact Us</h2>
                    <p className="text-slate-400">
                        If you have any questions about this Privacy Policy, please contact us at:
                    </p>
                    <div className="mt-4 bg-gray-100/50 p-6 rounded-xl border border-slate-700">
                        <p className="text-white font-semibold">Mahetaji Support</p>
                        <p className="text-slate-400">Email: <a href="mailto:support@Mahetaji.com" className="text-indigo-400 hover:text-indigo-300">support@Mahetaji.com</a></p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
