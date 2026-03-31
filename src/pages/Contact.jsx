import React from 'react';
import Footer from '../components/Footer';

const Contact = () => {
    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto py-16 px-4">
                <h1 className="text-4xl sm:text-5xl font-bold text-[#56B444] mb-8 text-center">Contact Us</h1>
                <div className="bg-gray-100 p-8 rounded-lg shadow-md max-w-2xl mx-auto">
                    <p className="text-xl font-semibold text-gray-800 mb-6 text-center">For Business & Technical Enquiry:</p>
                    <div className="space-y-4 text-center">
                        <p className="text-lg text-gray-700"><strong>Phone:</strong> +91 982 866 2165, 9929753386</p>
                        <p className="text-lg text-gray-700"><strong>Email:</strong> manoharsinghcompany2011@gmail.com</p>
                        <p className="text-lg text-gray-700"><strong>Website:</strong> www.msc-group.co.in</p>
                        <p className="text-lg text-gray-700"><strong>Address:</strong> RIICO Industrial Area Shilp Gram, Jaisalmer, Rajasthan 345001</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Contact;
