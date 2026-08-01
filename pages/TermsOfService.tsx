import React from 'react';

const TermsOfService: React.FC = () => {
    return (
        <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-screen">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Terms of Service</h1>

            <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-slate-400 mb-6">Last updated: November 29, 2025</p>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                    <p className="text-slate-400">
                        By downloading, installing, or using the Mahetaji software ("Software"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, do not use the Software. These Terms constitute a legal agreement between you and Mahetaji.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">2. License Grant</h2>
                    <p className="text-slate-400">
                        Subject to your compliance with these Terms and payment of any applicable fees, Mahetaji grants you a limited, non-exclusive, non-transferable, revocable license to install and use the Software for your internal business purposes.
                    </p>
                    <ul className="list-disc pl-6 text-slate-400 mt-2 space-y-2">
                        <li><strong>Single Device Plan:</strong> Use on one (1) computer.</li>
                        <li><strong>Growth Plan:</strong> Use on up to two (2) computers.</li>
                        <li><strong>Business Plan:</strong> Use on up to three (3) computers.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">3. Restrictions</h2>
                    <p className="text-slate-400">
                        You agree not to, and you will not permit others to:
                    </p>
                    <ul className="list-disc pl-6 text-slate-400 mt-2 space-y-2">
                        <li>License, sell, rent, lease, assign, distribute, transmit, host, outsource, disclose, or otherwise commercially exploit the Software.</li>
                        <li>Modify, make derivative works of, disassemble, decrypt, reverse compile, or reverse engineer any part of the Software.</li>
                        <li>Remove, alter, or obscure any proprietary notice (including any notice of copyright or trademark) of Mahetaji or its affiliates.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">4. Intellectual Property</h2>
                    <p className="text-slate-400">
                        The Software, including without limitation all copyrights, patents, trademarks, trade secrets, and other intellectual property rights are, and shall remain, the sole and exclusive property of Mahetaji.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">5. Updates and Maintenance</h2>
                    <p className="text-slate-400">
                        Mahetaji may from time to time provide enhancements or improvements to the features/functionality of the Software, which may include patches, bug fixes, updates, upgrades, and other modifications ("Updates"). Updates may modify or delete certain features and/or functionalities of the Software. You agree that Mahetaji has no obligation to (i) provide any Updates, or (ii) continue to provide or enable any particular features and/or functionalities of the Software to you.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">6. Limitation of Liability</h2>
                    <p className="text-slate-400">
                        To the maximum extent permitted by applicable law, in no event shall Mahetaji be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, for loss of data or other information, for business interruption, for personal injury, for loss of privacy arising out of or in any way related to the use of or inability to use the Software).
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">7. Termination</h2>
                    <p className="text-slate-400">
                        This Agreement is effective until terminated by you or Mahetaji. Your rights under this Agreement will terminate automatically without notice from Mahetaji if you fail to comply with any term(s) of this Agreement. Upon termination of the Agreement, you shall cease all use of the Software and delete all copies of the Software from your devices.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">8. Governing Law</h2>
                    <p className="text-slate-400">
                        These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Mumbai, India.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">9. Contact Information</h2>
                    <p className="text-slate-400">
                        If you have any questions about these Terms, please contact us at <a href="mailto:support@Mahetaji.com" className="text-indigo-400 hover:text-indigo-300">support@Mahetaji.com</a>.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsOfService;
