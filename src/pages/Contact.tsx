import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { submitContactForm } from '@/lib/apiService'; // Import API service

const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await submitContactForm({ name, email, message });
    if (success) {
      alert("Thank you for your message! We will get back to you shortly.");
      setName('');
      setEmail('');
      setMessage('');
    } else {
      alert("Failed to send message. Please try again later.");
    }
  };

  const pageTitle = `Contact Us - ${siteConfig.name}`;
  const pageDescription = "Get in touch with Ranked IPTV support. Send us a message, connect via WhatsApp or Telegram, or email us directly.";
  const pageUrl = `${siteConfig.seo.openGraph.url}/contact`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        {/* OpenGraph Meta Tags */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        {siteConfig.seo.openGraph.images.map((image, index) => (
          <meta key={index} property="og:image" content={image.url} />
        ))}
        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content={siteConfig.seo.twitter.card} />
        <meta name="twitter:site" content={siteConfig.seo.twitter.site} />
        <meta name="twitter:creator" content={siteConfig.seo.twitter.creator} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-accent mb-12">Contact Us</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-xl">
            <h2 className="text-2xl font-bold text-accent mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-300">Your Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-gray-300">Your Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-gray-300">Message</Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={6}
                  className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                />
              </div>
              <Button type="submit" variant="premium" size="lg" className="w-full py-3 text-lg">
                <Send className="mr-2 h-5 w-5" /> Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-gray-800 p-8 rounded-lg shadow-xl">
            <h2 className="text-2xl font-bold text-accent mb-6">Reach Out Directly</h2>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Mail size={32} className="text-accent" />
                <div>
                  <h3 className="text-xl font-semibold">Email Support</h3>
                  <a href={`mailto:${siteConfig.contactEmail}`} className="text-gray-300 hover:text-accent transition-colors">
                    {siteConfig.contactEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <MessageCircle size={32} className="text-accent" />
                <div>
                  <h3 className="text-xl font-semibold">WhatsApp</h3>
                  <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent transition-colors">
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Send size={32} className="text-accent" />
                <div>
                  <h3 className="text-xl font-semibold">Telegram</h3>
                  <a href={siteConfig.telegramLink} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent transition-colors">
                    Join us on Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;