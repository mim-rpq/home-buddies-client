
import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gray-900 p-5  text-white py-10 mt-16 ">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h1 className='font-black text-2xl text-primary lg:text-4xl pb-2 lg:mr-8'>HomeBuddies</h1>
                    <p className='text-sm'>Connecting roommates with ease. Find safe, verified, and compatible living partners in just a few clicks.</p>
                </div>

                <div className=''>
                    <h3 className="text-xl font-semibold mb-4">Terms & Conditions</h3>

                    <p className="text-sm text-gray-400">
                        By using this website, you agree to provide accurate and truthful information in all roommate listings and communications. Users must be at least 18 years old to post or respond to listings. Any form of harassment, spamming, or sharing of inappropriate content is strictly prohibited. We are not responsible for the actions or conduct of users outside this platform. Your use of this site also implies acceptance of our privacy policy and community guidelines. Violations may result in removal of content or account suspension without notice.
                    </p>
                </div>


                <div>
                    <h3 className="text-xl font-semibold mb-4">Contact Details</h3>
                    <p><strong>Email:</strong> homebuddies@gmail.com</p>
                    <p><strong>Phone:</strong> +1978698098</p>
                    <p><strong>Social:</strong> <a href="https://linkedin.com/in/yourname" target="_blank" className="underline text-blue-400">LinkedIn</a></p>
                    <p><strong>Best Time:</strong> Weekdays after 6 PM</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                    <div className="flex gap-4 text-2xl">
                        <a href="https://facebook.com" target="_blank" className="hover:text-blue-500"><FaFacebook /></a>
                        <a href="https://twitter.com" target="_blank" className="hover:text-blue-400"><FaTwitter /></a>
                        <a href="https://instagram.com" target="_blank" className="hover:text-pink-500"><FaInstagram /></a>
                        <a href="https://linkedin.com" target="_blank" className="hover:text-blue-300"><FaLinkedin /></a>
                    </div>
                </div>

            </div>

            <div className="text-center text-gray-400 text-sm mt-8">
                &copy; {new Date().getFullYear()} HomeBuddies. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
